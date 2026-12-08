const xpperlimit = 1000;

var handler = async (m, { conn, command, args }) => {
  let count = command.replace(/^blimit/i, '').trim();                   

  console.log(`Command after replace: ${count}`);             

  if (/all/i.test(count)) {
    count = Math.floor(global.db.data.users[m.sender].exp / xpperlimit);
  } else if (!isNaN(count) && count !== '') {
    count = parseInt(count);                            
  } else if (args[0] && !isNaN(args[0])) {
    count = parseInt(args[0]);                                            
  } else {
    count = 1;                                             
  }

  console.log(`Final count: ${count}`);             

  if (isNaN(count) || count <= 0) {
    conn.reply(m.chat, `[❗] Jumlah limit tidak valid. Masukkan angka yang benar.`, m);
    return;                                             
  }

  count = Math.max(1, count);

  if (global.db.data.users[m.sender].exp >= xpperlimit * count) {
    global.db.data.users[m.sender].exp -= xpperlimit * count;
    global.db.data.users[m.sender].limit += count;

    conn.reply(m.chat, `-XP ${xpperlimit * count} 💹\n+ ${count} Limit 🎫`, m);
  } else {
    conn.reply(m.chat, `[❗] XP Anda tidak mencukupi untuk membeli ${count} limit\n▸ *Mainkan Game untuk dapatkan beberapa uang!*`, m);
  }
}

handler.help = ['buylimit <jumlah limit yang ingin dibeli>'];
handler.tags = ['xp'];
handler.command = /^(b(uy)?limit)$/i;

handler.exp = 0;

export default handler;
