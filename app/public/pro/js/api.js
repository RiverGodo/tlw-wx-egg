var api = axios.create({
  baseURL: 'https://api.tledu100.com/exam_signup',
  // baseURL: 'http://192.168.6.134:4043/exam_signup',
  withCredentials: true,
  timeout: 5000,
  headers: { 'Content-Type': 'application/json;charset=UTF-8' }
});
//返回请求拦截，处理格式和token
api.interceptors.response.use(function (response) {
  if (response.status == 200) {
      if (response.data.res_code < -900) {
          localStorage.clear();
          window.location.reload();
      }
  }
  return response;
});
//设置日志
function setLog(api,params, error) {
  var mydate = new Date();
  mydate.setHours(mydate.getHours() + 8);
  axios.post(location.origin+'/sce', {
    location: location.href,
    date: mydate,
    api: api,
    info: error,
    params:params
  });
}