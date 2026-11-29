# resatyavcin

Next.js, React ve Tailwind CSS ile hazırlanmış tek sayfalık kişisel site.

## Çalıştırma

```bash
pnpm install
pnpm dev
```

Sayfa [http://localhost:3000](http://localhost:3000) adresinde açılır.

```bash
pnpm lint
pnpm build
pnpm start
```

## Yapı

- `src/app/page.tsx`: tek ana sayfa.
- `src/components/site`: görsel başlık, profil ve iletişim bağlantıları.
- `src/components/ui/drawer.tsx`: ortak Vaul drawer bileşenleri.
- `src/components/ui/page-drawer.tsx`: tam yükseklikte, iç içe kullanım destekli drawer.
- `src/lib/site.ts`: site adı ve sayfa metinleri.
- `src/components/site/articles-section.tsx`: yazı listesi, filtreler ve otomatik yenileme.
- `src/lib/article-feed.ts`: Gist JSON verisini sunucuda okur.
- `src/app/api/articles/route.ts`: açık sayfanın güncel listeyi aldığı uç nokta.
- `src/data/articles.json`: Gist'e kopyalanabilecek başlangıç içeriği.
- `src/public/header/hd.jpg`: kapak görseli.
- `src/public/avatar/pp.jpeg`: profil fotoğrafı.

## Yazıları GitHub Gist üzerinden yönetme

1. [GitHub Gist](https://gist.github.com) üzerinde `articles.json` adlı bir dosya oluşturun.
2. `src/data/articles.json` içeriğini bu dosyaya kopyalayın ve kaydedin.
3. Dosyanın **Raw** bağlantısını kopyalayın.
4. `src/lib/site.ts` içindeki `articles.gistRawUrl` alanına yapıştırın ve siteyi bir kez yayınlayın.
5. Bundan sonra içerikleri Gist'ten düzenleyin; yeniden derleme veya yayınlama gerekmez.

Bağlantı biçimi: `https://gist.githubusercontent.com/KULLANICI/GIST_ID/raw/articles.json`.
Raw bağlantısına eklenmiş sürüm kimliği otomatik kaldırılır; dosyanın güncel sürümü okunur.
Gist dosyası kimlik doğrulaması gerektirmeden okunabilir olmalıdır. GitHub token'ı gerekmez.

```json
{
  "articles": [
    {
      "id": "benzersiz-yazi-adi",
      "title": "Yazının başlığı",
      "url": "https://example.com/yazi",
      "category": "writing",
      "description": "Kısa açıklama veya paylaşma nedeni.",
      "author": "Yazarın adı"
    }
  ]
}
```

Kendi yazılarınız için `writing`, önerdiğiniz içerikler için `reading` kullanın.
`description` ve `author` isteğe bağlıdır. `id` benzersiz olmalı; başlık boş olamaz,
bağlantılar tam `https://` veya `http://` adresi olmalıdır. JSON içindeki sıralama korunur.
Tüm kayıtları kaldırmak için `{ "articles": [] }` kullanın.

Gist bağlantısı boşken yerel `src/data/articles.json` gösterilir. Bağlantı eklendiğinde
ilk içerik sunucuda Gist'ten alınır. Açık ve görünür sekmeler her 60 saniyede bir ve
sekmeye geri dönüldüğünde güncellenir. GitHub'ın kendi önbelleği ek gecikme oluşturabilir.
Gist'in bozuk JSON, geçersiz kayıt veya ağ hatası döndürmesi durumunda açık sayfa son
başarılı listesini korur ve tekrar dener. İlk yükleme başarısızsa hata durumu gösterilir.
Boş liste geçerli bir güncellemedir. Sunucu tarafındaki istek 5 saniyede zaman aşımına uğrar.
