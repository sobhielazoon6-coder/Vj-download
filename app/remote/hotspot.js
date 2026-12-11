'use strict';
/* vj_v5 — هوت سبوت ويندوز: يفتح نقطة اتصال اللابتوب بواجهة Windows الرسمية (NetworkOperatorTetheringManager).
   لا نفترض النجاح: إن رفض ويندوز نعيد سبب الرفض ليعرض البرنامج الحل اليدوي. */
const { spawn } = require('child_process');

/* ===================== هوت سبوت ويندوز ===================== */
function psQuote(s) { return "'" + String(s).replace(/'/g, "''") + "'"; }
function hotspotScript(on, ssid, pass) {
  return `
$ErrorActionPreference = 'Stop'
try {
  Add-Type -AssemblyName System.Runtime.WindowsRuntime
  $m = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation\`1' } | Select-Object -First 1
  function AwaitOp($op, [Type]$t) { $task = $m.MakeGenericMethod($t).Invoke($null, @($op)); $task.Wait(-1) | Out-Null; $task.Result }
  $ma = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' } | Select-Object -First 1
  function AwaitAct($op) { $task = $ma.Invoke($null, @($op)); $task.Wait(-1) | Out-Null }
  [Windows.Networking.Connectivity.NetworkInformation,Windows.Networking.Connectivity,ContentType=WindowsRuntime] | Out-Null
  [Windows.Networking.NetworkOperators.NetworkOperatorTetheringManager,Windows.Networking.NetworkOperators,ContentType=WindowsRuntime] | Out-Null
  $prof = [Windows.Networking.Connectivity.NetworkInformation]::GetInternetConnectionProfile()
  if ($prof -eq $null) { $prof = [Windows.Networking.Connectivity.NetworkInformation]::GetConnectionProfiles() | Select-Object -First 1 }
  if ($prof -eq $null) { Write-Output 'ERR|noprofile'; exit 0 }
  $tm = [Windows.Networking.NetworkOperators.NetworkOperatorTetheringManager]::CreateFromConnectionProfile($prof)
  if (${on ? '$true' : '$false'}) {
    $cfg = $tm.GetCurrentAccessPointConfiguration()
    $cfg.Ssid = ${psQuote(ssid)}
    $cfg.Passphrase = ${psQuote(pass)}
    AwaitAct ($tm.ConfigureAccessPointAsync($cfg))
    $r = AwaitOp ($tm.StartTetheringAsync()) ([Windows.Networking.NetworkOperators.NetworkOperatorTetheringOperationResult])
  } else {
    $r = AwaitOp ($tm.StopTetheringAsync()) ([Windows.Networking.NetworkOperators.NetworkOperatorTetheringOperationResult])
  }
  $c = $tm.GetCurrentAccessPointConfiguration()
  Write-Output ('OK|' + $r.Status + '|' + $tm.TetheringOperationalState + '|' + $c.Ssid)
} catch {
  Write-Output ('ERR|' + $_.Exception.Message)
}
`;
}
function hotspot(on, ssid, pass) {
  return new Promise((resolve) => {
    if (process.platform !== 'win32') { resolve({ ok: false, error: 'notwindows' }); return; }
    const script = hotspotScript(!!on, ssid, pass);
    const enc = Buffer.from(script, 'utf16le').toString('base64');
    let out = '';
    let done = false;
    const ps = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', enc], { windowsHide: true });
    const timer = setTimeout(() => { if (!done) { done = true; try { ps.kill(); } catch (e) { /* لا شيء */ } resolve({ ok: false, error: 'timeout' }); } }, 30000);
    ps.stdout.on('data', (d) => { out += d; });
    ps.stderr.on('data', (d) => { out += d; });
    ps.on('error', (e) => { if (done) return; done = true; clearTimeout(timer); resolve({ ok: false, error: String(e && e.message || e) }); });
    ps.on('close', () => {
      if (done) return; done = true; clearTimeout(timer);
      const line = out.split(/\r?\n/).map((x) => x.trim()).filter((x) => /^(OK|ERR)\|/.test(x)).pop() || '';
      const parts = line.split('|');
      if (parts[0] === 'OK') {
        const status = parts[1] || '';
        const ok = status === 'Success' || (on ? parts[2] === 'On' : parts[2] === 'Off');
        resolve({ ok, status, state: parts[2] || '', ssid: parts[3] || ssid, error: ok ? '' : status });
      } else resolve({ ok: false, error: parts[1] || out.trim().slice(0, 300) || 'unknown' });
    });
  });
}


module.exports = { hotspot };
