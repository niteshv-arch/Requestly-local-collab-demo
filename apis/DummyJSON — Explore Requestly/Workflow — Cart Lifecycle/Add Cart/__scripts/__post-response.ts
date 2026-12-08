const data = rq.response.json();

rq.environment.set("cartId", String(data.id));

rq.test("cart created with products", () => {
  rq.response.to.be.ok;
  rq.expect(data.products).to.be.an("array");
  rq.expect(data.products.length).to.be.above(0);
});