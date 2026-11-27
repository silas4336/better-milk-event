/** Tailwind 設定（原本寫在 index.html 的 tailwind.config）。
 * 重新產生 assets/tailwind.css：
 *   npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o assets/tailwind.css
 * 改了 index.html 裡的 class 之後要重跑一次，並把 assets/tailwind.css 一起 commit。
 * 不要加 --minify：壓縮會把品牌色轉成 hsla，顏色差一個色階。
 */
module.exports = {
    content: { relative: true, files: ['./index.html'] },
    theme: {
        extend: {
            colors: {
                brand: {
                    // 鮮乳坊官方品牌色
                    dark: '#2D2926',    // 深棕色
                    primary: '#F3A69D', // 官方品牌粉色 - 主色調
                    light: '#FBDACC',   // 官方品牌淺粉色 - 輔助色
                    pale: '#FFF5F2',    // 極淺粉色背景
                    cream: '#FFFFFF',   // 白色
                    gold: '#C9A962',    // 金色（用於頂級獎勵）
                    mint: '#B8D4CE'     // 薄荷綠點綴
                }
            },
            fontFamily: {
                display: ['"Noto Sans TC"', '"Microsoft JhengHei"', '"PingFang TC"', 'Arial', 'sans-serif'],
                sans: ['"Noto Sans TC"', '"Microsoft JhengHei"', '"PingFang TC"', 'Arial', 'sans-serif'],
            }
        }
    }
};
