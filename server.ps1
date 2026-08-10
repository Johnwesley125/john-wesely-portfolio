$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:8080/")
$listener.Start()
Write-Host "Server running at http://localhost:8080/"

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $relPath = $request.Url.LocalPath.TrimStart('/')
        if ([string]::IsNullOrEmpty($relPath)) {
            $relPath = "index.html"
        }
        
        $filePath = Join-Path "C:\Users\HSonta\.gemini\antigravity\scratch\john-wesely-portfolio" $relPath
        
        if (Test-Path $filePath) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            
            if ($relPath.EndsWith(".html")) {
                $response.ContentType = "text/html; charset=utf-8"
            } elseif ($relPath.EndsWith(".css")) {
                $response.ContentType = "text/css; charset=utf-8"
            } elseif ($relPath.EndsWith(".js")) {
                $response.ContentType = "application/javascript; charset=utf-8"
            } elseif ($relPath.EndsWith(".jpg") -or $relPath.EndsWith(".jpeg")) {
                $response.ContentType = "image/jpeg"
            } elseif ($relPath.EndsWith(".png")) {
                $response.ContentType = "image/png"
            }
            
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
        }
        $response.Close()
    } catch {
        # ignore request errors
    }
}
