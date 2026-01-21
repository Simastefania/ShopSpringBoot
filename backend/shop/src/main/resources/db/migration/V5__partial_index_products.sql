CREATE INDEX idx_products_stock_available
    ON products(stock)
    WHERE stock > 0;
