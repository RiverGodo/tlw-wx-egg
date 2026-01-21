
function wx_share(_shareUrl,_pt,_wx_share){
    if (_pt == 'wechat') 
        wxObj({
          shareUrl:_shareUrl,
          title: _wx_share.share_title,
          desc:  _wx_share.share_desc,
          link: '&',
          imgUrl: _wx_share.share_img_url
        });  
    else {
        // 在其他情况下设置meta标签
        document.querySelector('meta[itemprop="name"]').setAttribute('content',  _wx_share.share_title );
        document.querySelector('meta[itemprop="image"]').setAttribute('content', _wx_share.share_img_url );
        document.querySelector('meta[name="description"]').setAttribute('content', _wx_share.share_desc );
    }
}