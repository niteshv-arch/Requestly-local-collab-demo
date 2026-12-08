rq.test("cart is updated", () => {
  rq.response.to.be.ok;
  rq.response.to.have.header("content-type");
  const data = rq.response.json();
  rq.expect(data).to.have.property("products");
  rq.expect(data).to.have.property("totalProducts");
});