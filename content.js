document.addEventListener('click', function(e) {
  // Ctrlキー(またはMacのCmdキー) が押されていて、かつ「左クリック(0)」であるか
  if ((e.ctrlKey || e.metaKey) && e.button === 0) {
    
    let target = e.target.closest('a');
    
    if (target && target.href && target.href.includes('/hashtag/')) {
      e.preventDefault();
      
      let hashtagText = target.textContent.trim();
      let query = encodeURIComponent(hashtagText);
      let xSearchUrl = `https://x.com/search?q=${query}&src=typed_query`;
      window.open(xSearchUrl, '_blank');
    }
  }
}, true);