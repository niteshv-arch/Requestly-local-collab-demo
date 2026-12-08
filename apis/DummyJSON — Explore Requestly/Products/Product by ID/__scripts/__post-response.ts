rq.test("returns product details", () => {
  rq.response.to.have.status(200);
  const data = rq.response.json();
  rq.expect(data).to.have.property("title");
  rq.expect(data).to.have.property("price");
  rq.expect(data.rating).to.be.above(0);
});