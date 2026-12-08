rq.test("returns user profile", () => {
  rq.response.to.be.ok;
  const data = rq.response.json();
  rq.expect(data).to.have.property("firstName");
  rq.expect(data).to.have.property("email");
});