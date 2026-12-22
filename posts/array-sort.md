---
title: "【サンプル】sortで元の配列まで並び替わっていた話"
date: "2026-12-10"
tags: ["JavaScript"]
description: "mapやfilterと同じつもりでsortを使ったら、元のデータの順番が変わっていました。"
draft: true
---

タスク管理アプリを作っていたとき、一覧を日付順に並べ替えたら、なぜか元のデータの順番まで変わっていました。原因は `sort` でした。

## 何が起きたか

```js
const dates = ["2026-05-03", "2026-05-01", "2026-05-02"];
const sorted = dates.sort();

console.log(sorted); // ["2026-05-01", "2026-05-02", "2026-05-03"]
console.log(dates);  // こちらも同じ順番に変わっている
```

`sorted` という新しい配列ができると思っていたのですが、`sort` は元の配列そのものを並べ替えて、それを返しているだけでした。`sorted` と `dates` は同じ配列を指しています。

## mapとfilterは元の配列を変えない

それまでよく使っていた `map` と `filter` は、元の配列はそのままで、新しい配列を返します。

```js
const prices = [100, 200, 300];
const withTax = prices.map((price) => price * 1.1);

console.log(prices); // [100, 200, 300] のまま
```

これに慣れていたので、`sort` も同じだと思い込んでいました。

## 直し方

コピーしてから並べ替えるか、`toSorted` を使います。

```js
const sorted = [...dates].sort(); // コピーしてから並べ替える
const sorted2 = dates.toSorted(); // 元の配列は変えずに、並べ替えた配列を返す
```

`toSorted` は2023年ごろに追加された、比較的新しいメソッドです。

### ほかにも元の配列を変えるメソッド

調べてみると、`sort` のほかにもありました。

- `reverse`（逆順にする）
- `splice`（途中の要素を削除・追加する）
- `push` / `pop`（末尾に追加・末尾を削除する）

`push` はいつも使っていたのに、元の配列を変えているとはあまり意識していませんでした。
