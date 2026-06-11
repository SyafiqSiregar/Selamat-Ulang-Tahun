fetch('https://www.youtube.com/results?search_query=hindia+everything+u+are+lyrics')
  .then(r => r.text())
  .then(t => {
    // Find multiple video IDs just in case
    const m = t.match(/"videoId":"([^"]+)"/g);
    if(m) {
      console.log(m.slice(0,5).map(x => x.replace('"videoId":"', '').replace('"', '')).join(', '));
    } else {
      console.log('not found');
    }
  });
