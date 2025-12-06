const { execSync } = require("child_process");
const fs = require("fs");

// 除外リストを読み込む（第一引数で指定、なければ除外なし）
const excludeFile = process.argv[2];
const excludeNames = new Set(
    excludeFile && fs.existsSync(excludeFile)
        ? fs.readFileSync(excludeFile, "utf8").split("\n").map(s => s.trim()).filter(Boolean)
        : []
);

// brew info --json=v2 --installed で全パッケージ情報を取得
let brewJson;
try {
    const output = execSync("brew info --json=v2 --installed", { encoding: "utf8", maxBuffer: 50 * 1024 * 1024 });
    brewJson = JSON.parse(output);
} catch (e) {
    console.error("Error: Failed to get Homebrew package information. Make sure Homebrew is installed.");
    process.exit(1);
}

const results = [];

// formulae を処理
if (brewJson.formulae) {
    for (const formula of brewJson.formulae) {
        const name = formula.name;
        if (excludeNames.has(name)) continue;

        const version = formula.installed && formula.installed[0] ? formula.installed[0].version : "";
        const license = formula.license || "";
        const description = formula.desc || "";

        results.push({ name, version, license, description });
    }
}

// casks を処理
if (brewJson.casks) {
    for (const cask of brewJson.casks) {
        const name = cask.token;
        if (excludeNames.has(name)) continue;

        const version = cask.version || "";
        const license = ""; // casks にはライセンス情報がない
        const description = cask.desc || "";

        results.push({ name, version, license, description });
    }
}

// CSVヘッダー出力
console.log('"name","description","version","license"');

// CSVデータ出力（値をダブルクォートで囲み、内部のダブルクォートをエスケープ）
results.forEach(r => {
    const escape = (s) => '"' + String(s).replace(/"/g, '""') + '"';
    console.log(`${escape(r.name)},${escape(r.description)},${escape(r.version)},${escape(r.license)}`);
});
