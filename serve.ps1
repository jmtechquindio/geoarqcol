param(
  [int]$Port = 4174
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add("http://127.0.0.1:$Port/")
$Listener.Start()

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".mp4"  = "video/mp4"
  ".xml"  = "application/xml; charset=utf-8"
  ".txt"  = "text/plain; charset=utf-8"
  ".ico"  = "image/x-icon"
  ".svg"  = "image/svg+xml"
  ".json" = "application/json; charset=utf-8"
}

Write-Host "Serving GEOARQCOL at http://127.0.0.1:$Port/"
Write-Host "Press Ctrl+C to stop."

try {
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    $ReqPath = $Context.Request.Url.AbsolutePath
    if ($ReqPath -eq "/") { $ReqPath = "/index.html" }

    $SafeRel = $ReqPath.TrimStart("/") -replace "/", "\"
    if ($SafeRel -match "(^|\\)\.") {
      $Context.Response.StatusCode = 404
      $Context.Response.Close()
      continue
    }
    $FilePath = Join-Path $Root $SafeRel

    if (-not (Test-Path $FilePath -PathType Leaf)) {
      if ($ReqPath -match "\.(css|js|png|jpg|jpeg|webp|mp4|xml|txt|ico|svg|json|map)$") {
        $Context.Response.StatusCode = 404
        $Context.Response.Close()
        continue
      }
      $QueryPart = if ($Context.Request.Url.Query) { "&" + $Context.Request.Url.Query.TrimStart("?").Replace("&", "~and~") } else { "" }
      $Context.Response.StatusCode = 302
      $Context.Response.Redirect("/?/" + $ReqPath.TrimStart("/").Replace("&", "~and~") + $QueryPart)
      $Context.Response.Close()
      continue
    }

    $Ext = [System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()
    $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
    $Bytes = [System.IO.File]::ReadAllBytes($FilePath)
    $TotalLen = $Bytes.Length

    try {
      $Context.Response.AddHeader("Accept-Ranges", "bytes")
      $Context.Response.ContentType = $ContentType
      $Context.Response.StatusCode = 200
      $Context.Response.ContentLength64 = $TotalLen
      $Context.Response.OutputStream.Write($Bytes, 0, $TotalLen)
      $Context.Response.OutputStream.Close()
    } catch {
      try { $Context.Response.Abort() } catch {}
    }
  }
} finally {
  $Listener.Stop()
}
