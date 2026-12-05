# Notas e pendências

## Recuperação de password: callbackUrl da app mova_app (pendente)

Na **próxima versão** da app `mova_app`, trocar o `callbackUrl` em
`lib/core/services/appwrite_service.dart` (função `sendPasswordRecovery`) de
`https://movagomz.com://reset-password` para `https://movagomz.com/reset-password/`.

- O valor actual tem uma forma estranha (`movagomz.com:` lido como host com porta
  vazia, caminho `//reset-password`). Funciona só porque o Cloudflare Pages
  responde 308 de `//reset-password` para `/reset-password/` e preserva a query.
- **Não mexer nesse 308 até a app nova estar instalada**: as versões já
  publicadas dependem dele.
- O domínio já está registado como plataforma no Appwrite; não é preciso mudar
  nada na consola.
- O token de recuperação por link é válido 1 hora (documentação do Appwrite,
  secção Password Recovery). Uso único não está documentado para o link.
