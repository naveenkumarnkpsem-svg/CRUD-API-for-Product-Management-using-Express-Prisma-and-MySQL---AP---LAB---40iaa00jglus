const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../index');
const { expect } = chai;

chai.use(chaiHttp);

describe('Product API Tests', () => {
  let createdProductId;

  // Test authentication middleware
  describe('Authentication', () => {
    it('should return 401 for missing apiauthkey', (done) => {
      chai.request(app)
        .get('/api/products/get')
        .end((err, res) => {
          expect(res).to.have.status(401);
          expect(res.body).to.have.property('message', 'Access denied, apiauthkey is missing');
          done();
        });
    });

    it('should return 401 for invalid apiauthkey', (done) => {
      chai.request(app)
        .get('/api/products/get')
        .set('apiauthkey', 'invalid-key')
        .end((err, res) => {
          expect(res).to.have.status(401);
          expect(res.body).to.have.property('message', 'Failed to authenticate apiauthkey');
          done();
        });
    });
  });

  // Test CRUD operations with valid auth key
  describe('CRUD Operations', () => {
    const authHeader = { apiauthkey: '8a60348b-d4a4-564a-9b45-aab518adb7f4' };

    it('should create a new product', (done) => {
      chai.request(app)
        .post('/api/products/create')
        .set(authHeader)
        .send({
          name: 'Test Product',
          stock: 10,
          price: 99.99
        })
        .end((err, res) => {
          expect(res).to.have.status(201);
          expect(res.body).to.have.property('id');
          expect(res.body).to.have.property('name', 'Test Product');
          expect(res.body).to.have.property('stock', 10);
          expect(res.body).to.have.property('price', 99.99);
          createdProductId = res.body.id;
          done();
        });
    });

    it('should return 400 for missing required fields', (done) => {
      chai.request(app)
        .post('/api/products/create')
        .set(authHeader)
        .send({
          name: 'Test Product'
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          expect(res.body).to.have.property('error', 'All fields required');
          done();
        });
    });

    it('should get all products', (done) => {
      chai.request(app)
        .get('/api/products/get')
        .set(authHeader)
        .end((err, res) => {
          expect(res).to.have.status(200);
          expect(res.body).to.be.an('array');
          expect(res.body.length).to.be.greaterThan(0);
          done();
        });
    });

    it('should get product by ID', (done) => {
      chai.request(app)
        .get(`/api/products/getById/${createdProductId}`)
        .set(authHeader)
        .end((err, res) => {
          expect(res).to.have.status(200);
          expect(res.body).to.have.property('id', createdProductId);
          expect(res.body).to.have.property('name', 'Test Product');
          done();
        });
    });

    it('should update product (full update)', (done) => {
      chai.request(app)
        .put(`/api/products/put/${createdProductId}`)
        .set(authHeader)
        .send({
          name: 'Updated Product',
          stock: 20,
          price: 149.99
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          expect(res.body).to.have.property('name', 'Updated Product');
          expect(res.body).to.have.property('stock', 20);
          expect(res.body).to.have.property('price', 149.99);
          done();
        });
    });

    it('should partially update product', (done) => {
      chai.request(app)
        .patch(`/api/products/patch/${createdProductId}`)
        .set(authHeader)
        .send({
          stock: 30
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          expect(res.body).to.have.property('name', 'Updated Product');
          expect(res.body).to.have.property('stock', 30);
          expect(res.body).to.have.property('price', 149.99);
          done();
        });
    });

    it('should delete product', (done) => {
      chai.request(app)
        .delete(`/api/products/delete/${createdProductId}`)
        .set(authHeader)
        .end((err, res) => {
          expect(res).to.have.status(200);
          expect(res.body).to.have.property('message', 'Product is deleted');
          done();
        });
    });

    it('should return 404 for non-existent product', (done) => {
      chai.request(app)
        .get('/api/products/getById/99999')
        .set(authHeader)
        .end((err, res) => {
          expect(res).to.have.status(404);
          expect(res.body).to.have.property('error', 'Product not found');
          done();
        });
    });
  });
});
