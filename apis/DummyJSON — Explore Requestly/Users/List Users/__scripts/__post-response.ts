// ---- Status & Headers ----
rq.test("Status code is 200", () => {
	rq.response.to.have.status(rq.environment.get("myArr").last());
});
