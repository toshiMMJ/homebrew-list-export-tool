# Homebrew List Export Tool

A script that exports installed Homebrew packages to CSV format.

## Usage

```bash
node homebrew-to-csv.js
```

To save to a file:

```bash
node homebrew-to-csv.js > packages.csv
```

To exclude packages listed in a file:

```bash
node homebrew-to-csv.js exclude.txt > packages.csv
```

## Output Format

Outputs the following columns in CSV format:

| Column | Description |
|------|------|
| name | Package name |
| version | Version number |
| license | License type (formulae only) |
| description | Package description |

## Example Output

```csv
"name","version","license","description"
"git","2.43.0","GPL-2.0-only","Distributed revision control system"
"jq","1.7.1","MIT","Lightweight and flexible command-line JSON processor"
"visual-studio-code","1.85.1","","Code editing. Redefined"
```

## Features
- Exports both formulae and casks
- Optionally exclude packages by name using an exclude file (one name per line)
- License information is available for formulae (casks show empty license field)

---

# 日本語

インストール済みの Homebrew パッケージ一覧を CSV 形式で出力するスクリプト。

## 使い方

```bash
node homebrew-to-csv.js
```

ファイルに保存する場合:

```bash
node homebrew-to-csv.js > packages.csv
```

除外リストを指定する場合:

```bash
node homebrew-to-csv.js exclude.txt > packages.csv
```

## 出力形式

CSV 形式で以下の列を出力:

| 列名 | 説明 |
|------|------|
| name | パッケージ名 |
| version | バージョン番号 |
| license | ライセンス種別（formulaeのみ） |
| description | パッケージの説明 |

## 出力例

```csv
"name","version","license","description"
"git","2.43.0","GPL-2.0-only","Distributed revision control system"
"jq","1.7.1","MIT","Lightweight and flexible command-line JSON processor"
"visual-studio-code","1.85.1","","Code editing. Redefined"
```

## 機能

- formulae と casks の両方を出力
- 除外ファイルを指定して、名前でパッケージを除外可能（1行に1つ）
- ライセンス情報は formulae で利用可能（casks はライセンス欄が空白）
