rq.test("product matches CSV row", () => {
  rq.expect(rq.response.code).to.equal(200);
  const data = rq.response.json();
  rq.expect(String(data.id)).to.equal(String(rq.iterationData.get("productId")));
  rq.expect(data).to.have.property("title");
});
