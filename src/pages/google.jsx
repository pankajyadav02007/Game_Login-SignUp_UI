import {apiClient} from "../utils/apiClient"

const Google = () => {
    const quearyString = window.location.search;
    const urlParams = new URLSearchParams(quearyString);

// Query parameters ko nikalna
const code = urlParams.get("code");
console.log(code);

try {
 const data = apiClient.googleLogin({code})
 console.log(data)
} catch (error) {
    console.log(error)
}
    return <div>console.log("google")</div>
};

export default Google;