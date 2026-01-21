import axios from 'axios';
//axios 用法：
var api = axios.create({
    baseURL:'https://api.tledu100.com/exam_signup',
    withCredentials: true,
    timeout: 5000,
    headers: { 'Content-Type': 'application/json;charset=UTF-8' }
});
api.interceptors.response.use(function (response) {
    if (response.status == 200) {
        if (response.data.res_code < -900) {
            localStorage.removeItem('tlmall_token');
            window.location.reload();
        }
    }
    return response;
  });
export default api;
