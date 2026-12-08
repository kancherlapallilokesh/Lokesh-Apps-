lokeshapps.in - K. Lokesh Portfolio Website
===========================================

Files
- index.html  : the full website (profile photo is already inside this file)
- profile.jpg : backup copy of your profile photo

Go live on Vercel (free)
1. Go to vercel.com and sign in with GitHub.
2. Click "Add New" > "Project".
3. Easiest way: upload this folder to a new GitHub repo, then import that repo in Vercel.
   (Or install Vercel CLI and run "vercel" inside this folder.)
4. Framework preset: "Other". No build command needed. Click Deploy.

Connect your domain (lokeshapps.in)
1. In Vercel, open the project > Settings > Domains.
2. Add: lokeshapps.in  and  www.lokeshapps.in
3. Vercel shows DNS records. In your domain provider (GoDaddy / Hostinger / Namecheap) add:
   - A record     : @    ->  the IP Vercel shows (usually 76.76.21.21)
   - CNAME record : www  ->  cname.vercel-dns.com
4. Wait 10 minutes to a few hours. Vercel adds free HTTPS automatically.

To update the site later, replace index.html and redeploy.

Resume
- resume.html          : your resume as a web page (lokeshapps.in/resume.html)
- K-Lokesh-Resume.pdf  : the downloadable PDF linked from the portfolio
To update the PDF after editing resume.html, run this in PowerShell inside this folder:
  & "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD\K-Lokesh-Resume.pdf" "$PWD\resume.html"
