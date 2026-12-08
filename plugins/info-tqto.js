const tqtoText = `

*▸ - - - —「 BIG THANKS TO 」— - - - ◂*

*❉ WhiskeySockets:*

https://github.com/whiskeysockets

*❉ Nurutomo:*

https://github.com/Nurutomo

*❉ Istikmal:*

https://github.com/BochilGaming

*❉ Ariffb:*

https://github.com/Ariffb25

*❉ Ilman:*

https://github.com/ilmanhdyt

*❉ Amirul:*

https://github.com/amiruldev20

*❉ Rasel:*

https://github.com/raselcomel

*❉ Fatur:*

https://github.com/Ftwrr

*❉ Rominaru:*

https://github.com/Rominaru

*❉ Kannachann:*

https://github.com/Kannachann

*❉ The.sad.boy01:*

https://github.com/kangsad01

*❉ Ameliascrf:*

https://github.com/Ameliascrf

*❉ Fokus ID:*

https://github.com/Fokusdotid

*❉ Johannes:*

https://github.com/Johannes2803

*❉ BrunoSobrino:*

https://github.com/BrunoSobrino

*❉ Krisna:*

https://github.com/NevtBotz

*❉ LitRHap:*

https://github.com/LitRHap

*❉ Rlxfly:*

https://github.com/Rlxfly

*❉ Aine:*

https://github.com/Aiinne

*❉ Papah-Chan:*

https://github.com/FahriAdison

*❉ Xnuver XploitXen:*

https://github.com/Xnuvers007

*❉ Decryptable Dev:*

https://github.com/decryptable

*▸ - - - —「 Penulis Ulang ✏️ 」— - - - ◂*

*❉ ImYanXiao:*

https://github.com/ImYanXiao

*▸ - - - —「 Special Thanks 🙏 」— - - - ◂*

*❉ Kangsad01:*

*❉ Papah-Chan:*

*❉ Johannes:*

*❉ Krisna:*

*❉ Rlxfly:*


`

const nekoListUrl = 'https://raw.githubusercontent.com/ArugaZ/grabbed-results/main/random/anime/neko.txt'
const social = 'https://github.com/ImYanXiao'

let handler = async (m, { conn }) => {
    const res = await fetch(nekoListUrl)
    const list = (await res.text()).split('\n').filter(v => v.trim())
    const url = list[Math.floor(Math.random() * list.length)]
    const buffer = Buffer.from(await (await fetch(url)).arrayBuffer())
    return conn.reply(m.chat, tqtoText, m, {
        contextInfo: {
            externalAdReply: {
                showAdAttribution: false,
                mediaType: 1,
                title: 'Thanks For Helping Me🙏',
                thumbnail: buffer,
                renderLargerThumbnail: true,
                sourceUrl: social
            }
        }
    })
}

handler.help = ['tqto']
handler.tags = ['main']
handler.command = /^(credits|credit|thanks|thanksto|tqto)$/i

export default handler
