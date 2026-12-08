const data = rq.response.json();

rq.environment.set("authToken", data.accessToken);
rq.environment.set("userId", String(data.id));

rq.test("authenticated successfully", () => {
  rq.response.to.have.status(200);
  rq.expect(data.accessToken).to.be.a("string");
  rq.expect(data.refreshToken).to.be.a("string");
});