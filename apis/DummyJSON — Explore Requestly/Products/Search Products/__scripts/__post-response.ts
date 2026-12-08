rq.test("search returns results", () => {
  rq.response.to.be.ok;
  const data = rq.response.json();
  rq.expect(data.products).to.be.an("array");
  rq.expect(data.total).to.be.above(0);
});