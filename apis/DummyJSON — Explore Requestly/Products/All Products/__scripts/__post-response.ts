rq.test("returns paginated products", () => {
  rq.response.to.have.status(200);
  const data = rq.response.json();
  rq.expect(data.products).to.be.an("array");
  rq.expect(data.products.length).to.equal(5);
  rq.expect(data).to.have.property("total");
});

rq.test("responds within 2s", () => {
  rq.expect(rq.response.responseTime).to.be.below(2000);
});