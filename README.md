# MandAPI para DeepSeek Harness

**Veja seu saldo sem sair do DSH, compare preços e acompanhe os gastos de cada sessão.**

[MandAPI](https://mandapi.com) · [English](#english) · [Español](#español) · [简体中文](#简体中文)

**v0.4.0** · Versão de prévia para a interface web do DSH · **Idioma automático**

A instalação é gratuita. Você precisa de uma conta MandAPI. As chamadas aos modelos consomem o saldo da conta.

## Instalação

Com o DeepSeek Harness instalado, execute o comando abaixo no terminal e reinicie o perfil Web.

```sh
dsh plugin --profile web add https://github.com/mandapi-ai/dsh-plugin-mandapi.git
```

Para instalar pelo arquivo, baixe [dsh-plugin-mandapi-0.4.0.tgz](./dsh-plugin-mandapi-0.4.0.tgz) pelo botão **Download raw file**. Abra o terminal na pasta do arquivo e execute o comando abaixo.

```sh
dsh plugin --profile web add ./dsh-plugin-mandapi-0.4.0.tgz
```

Testado no Windows com DSH 0.4.0-rc.2 e Node 24.22.3. O pacote já está compilado.

## Primeiros passos

1. Abra **MandAPI** na barra lateral ou no topo da sessão e clique em **Entrar**.
2. Confira a conta em **app.mandapi.com** e clique em **Autorizar aplicativo**. A tela pode identificar o aplicativo móvel porque o plugin usa o mesmo fluxo de autorização.
3. Volte ao DSH. No seletor de modelos, escolha **MandAPI** e um modelo disponível para sua chave.

Na primeira abertura, o plugin segue as preferências de idioma do navegador e, em seguida, do sistema. Em **Resumo → Idioma**, escolha **Automático** para voltar a esse comportamento ou selecione português do Brasil, inglês, espanhol ou chinês simplificado. A escolha fica salva neste navegador. Se nenhum idioma for compatível, a interface usa inglês.

## Recursos

| Aba | O que você pode fazer |
| --- | --- |
| Resumo | Ver o saldo com quatro casas decimais, os gastos de hoje e o consumo da sessão. Ocultar os valores ao compartilhar a tela. |
| Consumo | Conferir até dez cobranças recentes com horário, modelo e valor. Uma mensagem pode gerar várias cobranças. |
| Modelos | Buscar modelos, marcar favoritos e escolher o padrão. Comparar os preços de entrada e saída em reais por milhão de tokens. |
| Chaves | Selecionar uma chave existente. A troca pode afetar outros clientes da conta, inclusive o aplicativo móvel. Conclua as tarefas em andamento antes de confirmar. |

## Como interpretar os valores

O saldo é da conta inteira. O gasto de hoje considera as cobranças recentes da chave ativa desde a meia-noite local. O histórico pode cobrir apenas parte do dia em contas com muito uso. A sessão soma apenas as requisições identificadas pelo plugin desde a versão 0.4. Um traço indica que nenhuma cobrança pôde ser associada à sessão. Se outro dispositivo usar a mesma chave, suas cobranças também poderão gerar avisos.

O plugin consulta o saldo após a atividade no DSH e a cada 5 segundos durante uma tarefa, 30 segundos em repouso ou 120 segundos em segundo plano. A cobrança pode demorar para aparecer. Consulte o [histórico completo na MandAPI](https://app.mandapi.com/console/usage).

## Conta e privacidade

O DSH armazena a chave no serviço de credenciais local como `MANDAPI_DSH_CONNECT_API_KEY`. No Windows, a sessão de renovação usa a proteção DPAPI do usuário atual. Nos demais sistemas, fica apenas na memória. O plugin salva localmente hashes de identificadores de requisições e sessões para associar cobranças. Os favoritos ficam no navegador. Saia da conta pelo plugin antes de desinstalá-lo.

Se a autorização falhar, cancele a conexão pendente, inicie outra e confirme apenas na página mais recente. Antes de relatar um problema, remova chaves, tokens, identificadores da conta e valores pessoais.

## English

Install with the command above, restart the Web profile and open **MandAPI → Entrar**. Approve the connection, then choose a model in DSH. Auto uses your browser or system language. Choose a different language under **Overview → Language**. The balance is account-wide. Daily spending covers the active key’s recent records.

## Español

Ejecuta el comando de instalación y reinicia el perfil Web. Abre **MandAPI → Entrar**, autoriza la conexión y elige un modelo en DSH. El modo automático sigue el idioma del navegador o del sistema. Puedes cambiarlo en **Resumen → Idioma**.

## 简体中文

执行上方安装命令并重启 DSH Web，打开 **MandAPI → Entrar**，在官网授权后选择模型。首次启动时自动匹配浏览器或系统语言，可在 **概览 → 语言** 手动切换或恢复自动模式。

---

MandAPI é uma integração independente para o DeepSeek Harness.
