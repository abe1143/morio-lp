MORIO — コーポレートサイト 公開用データ一式（多言語対応版）
==============================================================

■ 概要
このフォルダ一式を、そのままWebサーバーの公開ディレクトリ（ドキュメントルート）に
アップロードすれば公開できます。フォルダ構成・相対パスは変更しないでください。

■ ページ構成（日本語＝既定 / English / 简体中文）
  トップ（HOME）
    index.html        … 日本語（既定）
    index.en.html     … English
    index.zh.html     … 简体中文
  特設ページ THE STUMP
    the-stump.html / the-stump.en.html / the-stump.zh.html
  特設読み物「不動産イノベーション宣言」
    不動産イノベーション宣言.html  … 日本語（画像・フォント内包の単体完結ファイル）
    manifesto.en.html              … English
    manifesto.zh.html              … 简体中文
  特別コラム「清水寺は、千年分の家賃を生んでいる」（THE STUMP から遷移）
    the-stump-column-kiyomizu.html / .en.html / .zh.html
  役割構成図（Orchestration）
    orchestration.js               … トップの役割構成図アニメーション本体
  結晶化アニメーション（The Process）
    crystallization.html           … アニメーション単体ページ
    crystallization.js             … アニメーション本体（index.html と共有）
  assets/
    morio.css / motion.css        … スタイルシート
    morio.js  / motion.js         … スクリプト
    audio/morio-theme.mp3         … BGM
    img/                          … 画像

■ 言語切り替え（重要）
  ・各ページ右上の「日 / EN / 中」で切り替わります。
  ・選択した言語は端末に記憶され（localStorage）、別ページへ移動しても維持されます。
  ・各ページの内部リンクは、同じ言語の対応ページへ接続されます。
  ・トップに記憶言語と異なる言語で直接アクセスした場合、記憶言語へ自動転送されます。

■ 翻訳の状況（担当者へ）
  ・トップ（index）と THE STUMP は EN / 中 とも全文翻訳済みです。
  ・「不動産イノベーション宣言」は、表紙・目次・2026年序文（書評）・宣言5箇条・奥付を
    EN / 中 に翻訳済みです。本文のうち【2017年の歴史本編（はじめに・第1〜4章・
    グラッセッリ対談・図版キャプション）】は現時点で日本語のままです（翻訳準備中）。

■ 動作環境・注意事項
  ・英文/日本語フォントは Google Fonts（オンライン）を読み込みます。オフライン環境では
    既定フォントで表示されます。
  ・「不動産イノベーション宣言.html」(日本語版) は画像・フォントを内包し単体完結します。
  ・トップの画像は高解像度です。表示速度を重視する場合は担当者の判断で軽量化可能です
    （レイアウトは変わりません）。
  ・独自ドメインで公開する場合、index.html がトップページになります。

■ 文字コード
  すべて UTF-8 です。日本語ファイル名（不動産イノベーション宣言.html）を含むため、
  サーバーの文字コード設定が UTF-8 であることをご確認ください。

■ 今回の更新内容（ポジショニング改訂）※2026-09 更新
  ・メッセージ改訂：MORIOを「上位レイヤー」ではなく、これまで空いていた
    「横断的な整合性を担う席（空席）」を埋める存在として再定義。全言語で文言差し替え。
  ・役割構成図を刷新（orchestration.js）：設計・デザイン／開発事業者／運営管理の
    3専門家を主役として上段に配置し、MORIO はそれを下から支えるプロデューサー層に。
  ・用語統一：資産の生涯価値は「ALTV（Asset Lifetime Value）」に統一。
    金融用語の LTV（Loan to Value）との混同を避けるため。
    変数05は「NOI・IRR・LTV」→「NOI・IRR・資本構成」に変更。
  ・セクション01にミッション「ALTVの最大化」を明記（日・英・中）。
  ・差し替え対象：index.html / index.en.html / index.zh.html / orchestration.js
    （ほか assets/ 一式は念のため全置換を推奨）
  ・特別コラム（the-stump-column-kiyomizu.*）を新規追加。

■ 過去の更新内容（The Process / 結晶化アニメーション）※2026-06 追加
  ・トップ（index.html）の STATEMENT 直後に「The Process」セクションを新設。
    「不動産プロデュース＝カオス（高エントロピー）を収斂させ、美しい結晶へ
    結晶化させるプロセス」を可視化したアニメーションを埋め込み。
  ・ナビゲーションに「Process」リンク（#process）を追加。
  ・新規ファイル: crystallization.js（本体）/ crystallization.html（単体ページ）。
  ・追加CSSは index.html の <style> 内（.crystal-* 一式）にスコープして同梱。
    既存 morio.css / motion.css は変更していません。
  ・埋め込み版は画面内に入ると先頭から自動再生（0.5×速度・ループ、操作バー非表示）。
    prefers-reduced-motion 環境では最終形（結晶）を静止表示。
  ・crystallization.js は #crystalStage（埋め込み）と #stage（単体）を自動判別し
    両方で共有。外部ライブラリ・ビルド工程は不要です。
  ・英語版/中文版（index.en / index.zh）への展開は、ナレーション文を各言語化した
    うえで同様のセクションを追加すれば対応可能です（現状は日本語のみ）。
