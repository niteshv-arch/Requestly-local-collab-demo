// ---- Status & Headers ----
rq.test("Status code is 200", () => {
	rq.response.to.have.status(200);
});

rq.test("Response is OK", () => {
	rq.response.to.be.ok;
});

rq.test("Content-Type header is present", () => {
	rq.response.to.have.header("Content-Type");
});

rq.test("Content-Type is text/html", () => {
	rq.expect(rq.response.headers["content-type"]).to.include("text/html");
});

// ---- Response Body Validation ----
rq.test("Response body is not empty", () => {
	const body = rq.response.text();
	rq.expect(body.length).to.be.greaterThan(0);
});

rq.test("Response is valid HTML", () => {
	const body = rq.response.text();
	rq.expect(body).to.include("<!doctype html>");
	rq.expect(body).to.include("<html");
	rq.expect(body).to.include("</html>");
});

rq.test("Page title is correct", () => {
	const body = rq.response.text();
	rq.expect(body).to.include("<title>Requestly Playground</title>");
});

rq.test("Meta description is present", () => {
	const body = rq.response.text();
	rq.expect(body).to.include('name="description"');
	rq.expect(body).to.include("Requestly Playground");
});

// ---- Caching Headers ----
rq.test("Cache-Control header is present", () => {
	rq.response.to.have.header("cache-control");
});

rq.test("ETag header is present", () => {
	rq.response.to.have.header("etag");
});

// ---- Performance ----
rq.test("Response time is below 2000ms", () => {
	rq.expect(rq.response.time).to.be.below(2000);
});