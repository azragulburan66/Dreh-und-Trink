#!/bin/bash
# Önizleme: bash release.sh v1.0 --preview
# Yayın: bash release.sh v1.0
set -euo pipefail
cd "$(dirname "$0")"
repo='azragulburan66/Yapay-Zeka-Proje-ilk-prompt'
version=${1:-}
mode=${2:-}
fail() { echo "$1" >&2; exit 1; }
[[ $# -le 2 && "$version" =~ ^v[0-9]+\.[0-9]+(\.[0-9]+)?$ ]] || fail 'Örnek kullanım: bash release.sh v1.0'
[[ -z "$mode" || "$mode" == --preview ]] || fail 'Geçersiz seçenek.'
# Yalnızca istenen sürümün bölümünü al.
notes=$(awk -v v="$version" '
  /^## / { active = ($2 == v); if (active) count++; next }
  active { print }
  END { if (count != 1) exit 1 }
' RELEASE_NOTES.md) || fail 'Sürüm başlığı bulunamadı veya birden fazla kez yazıldı.'
[[ "$notes" =~ [^[:space:]] ]] || fail 'Sürüm notları boş.'
body=$(printf '## Sürüm Notları\n\n%s' "$notes")
if [[ "$mode" == --preview ]]; then
  printf '%s\n%s\n' "$version" "$body"
  exit 0
fi
# Önceden gönderilen etiketi kullan. Yeni etiket oluşturma.
git rev-parse --verify --quiet "refs/tags/$version^{commit}" >/dev/null || fail 'Önce sürüm etiketini oluşturup GitHub’a gönder.'
if command -v gh >/dev/null 2>&1 && gh auth status --hostname github.com >/dev/null 2>&1; then
  gh release create "$version" --repo "$repo" --verify-tag --title "$version" --notes "$body"
else
  # GitHub CLI yoksa Safari'de doldurulmuş yayın sayfasını aç.
  url=$(python3 - "$repo" "$version" "$body" <<'PY'
import sys
from urllib.parse import urlencode
repo, tag, body = sys.argv[1:]
query = urlencode(dict(tag=tag, title=tag, body=body))
print('https://github.com/' + repo + '/releases/new?' + query)
PY
  )
  open -a Safari "$url"
  echo 'Henüz yayımlanmadı. Safari’de etiketi ve notları kontrol edip Publish release düğmesine bas.'
fi
