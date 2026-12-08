rq.test("cart is deleted", () => {
  rq.response.to.have.status(200);
  const data = rq.response.json();
  rq.expect(data.isDeleted).to.equal(true);
  rq.expect(data).to.have.property("deletedOn");
});