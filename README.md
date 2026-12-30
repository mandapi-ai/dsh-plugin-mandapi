# MandAPI for DeepSeek Harness

**Compare model prices, choose a model and track what you spend without leaving DSH.**

[MandAPI](https://mandapi.com) · [Português](#português) · [Español](#español) · [简体中文](#简体中文)

Version **0.4.0** · Web UI preview · Requires a MandAPI account. The plugin is free to install. Model requests use your account balance.

## Install

With DeepSeek Harness installed, run this in a terminal and restart the Web profile.

```sh
dsh plugin --profile web add https://github.com/mandapi-ai/dsh-plugin-mandapi.git
```

Prefer a local package? Download [dsh-plugin-mandapi-0.4.0.tgz](./dsh-plugin-mandapi-0.4.0.tgz) using **Download raw file**. From the download folder, run the following command.

```sh
dsh plugin --profile web add ./dsh-plugin-mandapi-0.4.0.tgz
```

Tested on Windows with DSH 0.4.0-rc.2 and Node 24.22.3. This repository includes the prebuilt plugin. No separate build step is required.

1. Open **MandAPI** in the sidebar or the session header. Choose **Sign in**.
2. Approve the connection at **app.mandapi.com**. The consent page may identify the mobile client because the plugin uses the same authorization flow.
3. Return to DSH. Choose **MandAPI** in the model picker. The model list follows the permissions of your bound key.

## What you can do

| Tab | Features |
| --- | --- |
| Overview | Check the four-decimal balance, current-key spending today and matched session charges. Hide amounts when sharing your screen. |
| Charges | See the last ten billed requests, including the time, model and charge for each. One message can generate multiple charges. |
| Models | Search, star favorites and set the default model. Compare list prices in Brazilian reais per million input and output tokens. |
| Keys | Select an existing key. Changes to the server-side binding may affect other clients, including mobile. Finish active tasks before switching. |

## How to read the numbers

The balance is account-wide. Usage comes from the active key’s recent billing records. Today starts at local midnight. A busy key can exceed the history window. Session totals include only matched request IDs captured since installing v0.4. A dash means no matching charge is available. Other devices sharing your key may generate charge notices.

The plugin checks for changes after DSH activity and polls every 5 seconds while running, 30 seconds while idle and 120 seconds in the background. Settlement may take longer. For your full billing history, open [MandAPI usage](https://app.mandapi.com/console/usage).

## Account and privacy

The DSH host stores the model key in its credential service under `MANDAPI_DSH_CONNECT_API_KEY`. Windows protects the refresh session with current-user DPAPI. Other platforms keep the refresh session in memory. The host keeps hashed request and session identifiers locally for matching bills. Favorites are stored in this browser. Sign out of MandAPI before removing the plugin.

If authorization fails, cancel the pending connection and start again. Approve only the newest page. If charges are missing, check the active key and the account usage page. Please remove tokens, key names, account identifiers and balances from bug reports.

## Português

**Veja seu saldo, compare preços e acompanhe os gastos no DeepSeek Harness.** Use o comando acima e reinicie o perfil Web. Abra **MandAPI → Entrar**, autorize a conexão e escolha o modelo no DSH. Em **Modelos**, a estrela salva seus favoritos. Os preços de entrada e saída aparecem em reais por milhão de tokens. O saldo é da conta. Os gastos de hoje correspondem à chave atual.

## Español

**Consulta tu saldo y compara precios en DeepSeek Harness.** Ejecuta el comando de instalación y reinicia el perfil Web. Abre **MandAPI → Iniciar sesión**, autoriza la conexión y elige un modelo en DSH. El saldo corresponde a la cuenta y el gasto de hoy a la clave activa.

## 简体中文

执行安装命令并重启 DSH Web，在侧边栏或会话顶部打开 **MandAPI → 登录**，完成官网授权后即可在原生菜单选择模型。账户余额按官网计费配置显示，今日消费按当前密钥最近的账单统计，会话消费只包含成功匹配的请求。

---

MandAPI is an independent integration for DeepSeek Harness.
