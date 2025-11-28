import xtRequest from "../request";
export function getHomeSuggests() {
    return xtRequest.get({
        url: "home/hotSuggests",
    })
}