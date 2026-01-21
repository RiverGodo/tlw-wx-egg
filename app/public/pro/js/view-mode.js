//判断是手机还是电脑操作
if(!localStorage.getItem("is_pc")||localStorage.getItem("is_pc")==undefined){
  localStorage.setItem("is_pc",IsPC());
}
if(localStorage.getItem("is_pc")=="pc"){   //电脑
  var all_pc_sytle = document.getElementsByClassName("pcStyle");
  var pc_style_len = all_pc_sytle.length;
  for(var i=0;i<pc_style_len;i++) {
    all_pc_sytle[0].setAttribute("class", "setbody");
  } 
  document.documentElement.style.fontSize = document.documentElement.clientWidth / 27.5 + 'px';
}
function IsPC() {
      var userAgentInfo = navigator.userAgent;
      var Agents = ["Android", "iPhone",
                  "SymbianOS", "Windows Phone",
                  "iPad", "iPod"];
      var flag = "pc";
      for (var v = 0; v < Agents.length; v++) {
          if (userAgentInfo.includes(Agents[v])) {
              flag = "phone";
              break;
          }
      }
      return flag;
}
