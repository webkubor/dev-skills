// 通用架构边界与代码卫生门禁（零外部依赖，可直接复制到目标仓库 scripts/ 或 tests/）。
// 用法：node --test scripts/arch-guard.test.mjs
// 按项目需要调整 SCAN_DIRS / MAX_LINES / ALLOW_LARGE_FILES。
import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const SCAN_DIRS = ['src', 'web/src', 'frontend/src', 'server']
const CODE_EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.vue'])
const MAX_LINES = 600
const MAX_CONSECUTIVE_COMMENT_LINES = 3

// 历史大文件豁免清单（只减不增）：填相对仓库根路径，例如 'src/views/LegacyPage.vue'
const ALLOW_LARGE_FILES = new Set([])
// 允许裸 fetch 的底层适配文件（如 API client 本身）
const ALLOW_RAW_FETCH_IN_UI = new Set([])
// 历史长注释豁免清单（只减不增）
const ALLOW_LEGACY_COMMENTS = new Set([])

function walk(dir, out = []) {
  let entries = []
  try { entries = readdirSync(dir) } catch { return out }
  for (const name of entries) {
    if (name === 'node_modules' || name === 'dist' || name.startsWith('.')) continue
    const full = path.join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) walk(full, out)
    else if (CODE_EXT.has(path.extname(name))) out.push(full)
  }
  return out
}

const files = SCAN_DIRS.flatMap(d => walk(path.join(ROOT, d)))
const rel = f => path.relative(ROOT, f).split(path.sep).join('/')

test('arch-guard: UI/视图层不直接调用裸 fetch 或跨越依赖 db/storage 层', () => {
  const violations = []
  for (const file of files) {
    const r = rel(file)
    if (!/(^|\/)(views|pages|components)\//.test(r)) continue
    if (ALLOW_RAW_FETCH_IN_UI.has(r)) continue
    const src = readFileSync(file, 'utf8')
    if (/\bfetch\s*\(/.test(src)) violations.push(`${r}: UI 层禁止裸调用 fetch()，请走 api/ 或 composable 封装`)
    if (/from\s+['"][^'"]*\/(db|database|storage)\b/.test(src)) violations.push(`${r}: UI 层禁止直接引用 db/storage 层`)
  }
  assert.deepEqual(violations, [])
})

test('arch-guard: 通用工具层 (utils/lib/shared) 禁止反向依赖视图或路由层', () => {
  const violations = []
  for (const file of files) {
    const r = rel(file)
    if (!/(^|\/)(utils|lib|shared)\//.test(r)) continue
    const src = readFileSync(file, 'utf8')
    if (/from\s+['"][^'"]*\/(views|pages|components|routes|features)\//.test(src)) {
      violations.push(`${r}: 工具层禁止反向 import 视图/路由/业务页面层`)
    }
  }
  assert.deepEqual(violations, [])
})

test(`arch-guard: 单文件行数不超过 ${MAX_LINES} 行（防巨无霸垃圾文件）`, () => {
  const violations = []
  for (const file of files) {
    const r = rel(file)
    if (ALLOW_LARGE_FILES.has(r)) continue
    const lines = readFileSync(file, 'utf8').split('\n').length
    if (lines > MAX_LINES) violations.push(`${r}: ${lines} 行（上限 ${MAX_LINES}，请按职责拆分）`)
  }
  assert.deepEqual(violations, [])
})

test('arch-guard: 注释收敛（禁止大段注释块、历史过程叙述与被注释掉的废弃代码）', () => {
  const violations = []
  const historyNoise = /\b(202\d-\d{2}-\d{2}|MR\s*!\d+|PR\s*#\d+|issue\s*#\d+)\b|踩坑|实测通过|排查过程/i
  const commentedCode = /^\/\/\s*(import\s|export\s|const\s|let\s|var\s|function\s|return\s|if\s*\(|for\s*\(|await\s)/

  for (const file of files) {
    const r = rel(file)
    if (ALLOW_LEGACY_COMMENTS.has(r)) continue
    const lines = readFileSync(file, 'utf8').split('\n')
    let commentRun = 0
    let codeCommentRun = 0

    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim()
      if (trimmed.startsWith('//')) {
        commentRun++
        if (commentRun === MAX_CONSECUTIVE_COMMENT_LINES + 1) {
          violations.push(`${r}:${i + 1} 连续注释超过 ${MAX_CONSECUTIVE_COMMENT_LINES} 行，规则请移入 docs/ 或 Spec，代码只留一行指针`)
        }
        if (historyNoise.test(trimmed)) {
          violations.push(`${r}:${i + 1} 注释包含日期/单号或排查过程，请放进 commit 或 MR 描述`)
        }
        if (commentedCode.test(trimmed)) {
          codeCommentRun++
          if (codeCommentRun === 3) {
            violations.push(`${r}:${i + 1} 疑似保留了被注释掉的废弃代码，请直接删除（git 有历史）`)
          }
        } else {
          codeCommentRun = 0
        }
      } else {
        commentRun = 0
        codeCommentRun = 0
      }
    }
  }
  assert.deepEqual(violations, [])
})
