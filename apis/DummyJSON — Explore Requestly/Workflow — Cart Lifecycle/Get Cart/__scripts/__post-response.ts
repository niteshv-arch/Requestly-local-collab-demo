rq.test("returns cart details", () => {
  rq.response.to.have.status(200);
  rq.response.to.have.jsonBody("products");
  const data = rq.response.json();
  rq.expect(data.totalProducts).to.be.above(0);
});