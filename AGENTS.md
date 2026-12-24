# AGENTS.md

## Git Workflow

- **Atomic Semantic Commits:** Her değişiklik tamamlanır tamamlanmaz anında, tek bir mantıksal işi kapsayan atomic semantic commit ile commit edilmelidir.
- Commit mesajları Conventional Commits formatını izlemelidir (ör. `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`, `perf:`).
- İlgisiz değişiklikler aynı commit içinde birleştirilmemelidir; her dosya/değişiklik grubu kendi anlamlı commit'inde tutulmalıdır.

## Release & Summary Workflow

- **Test & Publish Kontrolü:** Yayın (publish) öncesinde kapsamlı testler ve build kontrolleri (`npm run lint`, `npm run test`, `npm run build`) çalıştırılır; sorun varsa düzeltilir, sorun yoksa yayınlanır.
- **Teknik Olmayan Özet:** Her yayın veya kapsamlı değişiklik sonrasında kullanıcıya "neler yeni / neler yapıldı" başlıklarını içeren sade, teknik olmayan bir özet sunulur.
