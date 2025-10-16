import eleventyFetch from "@11ty/eleventy-fetch";

export async function getParks() {
  const npsApiKey = import.meta.env.NPS_API_KEY;
  const url = "https://developer.nps.gov/api/v1/parks";
  const params = {
    limit: 600,
  };
  const urlParameters = new URLSearchParams(params);
  const urlWithParams = `${url}?${urlParameters}`;
  console.log(urlWithParams);

  const data = await eleventyFetch(urlWithParams, {
    duration: "1d",
    type: "json",
    verbose: "true",
    fetchOptions: {
      headers: {
        authorization: "Bearer",
        "X-Api-Key": npsApiKey,
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
      },
    },
  });
  return data;
}
