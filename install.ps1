# 免重启安装/修复脚本：把皮肤作为资产放进 web profile，
# 经皮肤中心 API 走 patch 层激活（HMR 热重载，无需重启 dsh web）。
# 用法（普通 PowerShell）：
#   powershell -ExecutionPolicy Bypass -File .\install.ps1
$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$profile = "$env:USERPROFILE\.dsh\profiles\web"
$dst = "$profile\node_modules\@linxin666\dsh-client-ui-skin-jarvis"

Write-Host "[1/3] 重建皮肤包目录 ..."
if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
New-Item -ItemType Directory -Force -Path $dst | Out-Null
foreach ($item in @('package.json', 'skin.json', 'cordis.patch.yml', 'README.md', 'lib')) {
  Copy-Item (Join-Path $ScriptDir $item) (Join-Path $dst $item) -Recurse -Force
}

Write-Host "[2/3] 清理 manifest 接线（避免重启后重复条目）..."
node -e "const fs=require('fs');const p=process.argv[1];const j=JSON.parse(fs.readFileSync(p,'utf8'));let c=false;if(j.dependencies&&j.dependencies['@linxin666/dsh-client-ui-skin-jarvis']){delete j.dependencies['@linxin666/dsh-client-ui-skin-jarvis'];c=true;}const b=j.dsh.profile.bundles;if(Array.isArray(b)&&b.includes('@linxin666/dsh-client-ui-skin-jarvis')){j.dsh.profile.bundles=b.filter(x=>x!=='@linxin666/dsh-client-ui-skin-jarvis');c=true;}if(c){fs.writeFileSync(p,JSON.stringify(j,null,2)+'\n');console.log('manifest cleaned');}else{console.log('manifest already clean');}" "$profile\package.json"

Write-Host "[3/3] 经皮肤中心 API 激活（HMR）..."
Invoke-RestMethod -Uri 'http://127.0.0.1:3080/api/skin-center/apply' -Method Post -Body '{"skin":"jarvis"}' -ContentType 'application/json' | Out-Null

Write-Host "完成 — 刷新 http://127.0.0.1:3080 即可看到皮肤。"
Write-Host "如需皮肤出现在皮肤中心 GUI 列表："
Write-Host ("  node `"" + $ScriptDir + "\patch-skin-center.mjs`" `"" + $profile + "\node_modules\@linxin666\dsh-client-ui-skin-center\lib\client.js`"")
