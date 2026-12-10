-- 紫洋葱博客 · 拉线记录 & 球线库存
-- Cloudflare D1 (SQLite) 建表 + 种子数据
-- 在 D1 控制台执行，或 wb db execute <db> --file=seed.sql

CREATE TABLE IF NOT EXISTS stringing_records (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  date       TEXT NOT NULL DEFAULT '',
  racket     TEXT NOT NULL DEFAULT '',
  brand      TEXT NOT NULL DEFAULT '',
  line       TEXT NOT NULL DEFAULT '',
  line_brand TEXT NOT NULL DEFAULT '',
  tension    TEXT NOT NULL DEFAULT '',
  method     TEXT NOT NULL DEFAULT '',
  note       TEXT NOT NULL DEFAULT '',
  owner      TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_stringing_owner ON stringing_records(owner);

CREATE TABLE IF NOT EXISTS line_inventory (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  brand      TEXT NOT NULL DEFAULT '',
  model      TEXT NOT NULL DEFAULT '',
  spec       TEXT NOT NULL DEFAULT '',
  stock      INTEGER NOT NULL DEFAULT 0,
  unit       TEXT NOT NULL DEFAULT '根',
  note       TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_inventory_brand ON line_inventory(brand);

-- ============ 种子数据（当前 56 条拉线记录） ============
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','wong DX-12','wong','未知训练线','未知','26 28','李宁两节改','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','博奇之枪','爱坤','cx66','爱坤','26 28','sz','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.7','弓箭11Pro','尤尼克斯','vbs66n','威克多','26 28','尤尼克斯四节','','窦嘉琦');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.7','战戟9000','李宁','kzn z63x','科祖纳','26 28','sz','预拉10%','李昌贵');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.6','的幸','的幸','未知线','未知','25 26','sz','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.6','小铁锤','威克多','js63','熏风','26 28','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.6','战戟小马达','李宁','js63','熏风','26 28','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.6','天斧88dPro','尤尼克斯','bg80','尤尼克斯','26 28','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.5','小铁锤Pro','威克多','js65','熏风','25 26','李宁两节改','预拉10%','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.4','龙牙二代Pro','威克多','bg80','尤尼克斯','26 28','尤尼克斯四节','','王渊');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.4','雷霆 80','李宁','taan80','泰昂','25 27','尤尼克斯四节','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.4','波力未知','波力','wong 63','尤尼克斯','25 27','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.3','战戟9000','李宁','n63','李宁','26 28','sz','预拉10%','李昌贵');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.3','核能矩阵 影袭8000','核能矩阵','ti63p','核能矩阵','26 28','sz','预拉10%','李昌贵');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('12.3','龙牙二代','威克多','bg80','尤尼克斯','26 28','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.30','雷霆90new','李宁','bg80p','尤尼克斯','26 28','李宁两节改','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.30','天斧77 Pro','尤尼克斯','xb63','尤尼克斯','26 28','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.30','s1000','雷利特','js63','熏风','26 28','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.30','wong 明','wong','zm62','未知','26 27','尤尼克斯四节','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.29','龙牙缪斯二代','威克多','js65','熏风','26 27','李宁两节改','','王雨思');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.29','普瑞 未知','普瑞','vbs100','威克多','27','李宁两节改','','邢函逸');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.28','wong zf2','wong','vbs100','威克多','26 26','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.28','烟花','川崎','js63','熏风','24 26','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.28','西瓜刀','威克多','vbs66n','威克多','26 28','李宁两节改','','窦嘉琦');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.26','dzs','尤尼克斯','js63','熏风','26 27','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.25','小隼 Pro','威克多','js63','熏风','25 27','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.25','驭 12','威克多','js63','熏风','26 28','李宁两节改','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.23','天斧77 Pro','尤尼克斯','js63','熏风','26 28','尤尼克斯四节','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.23','雷霆90new','李宁','js63','熏风','26 28','李宁两节改','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.20','雷霆80二代','李宁','科祖纳 z58','科祖纳','28 28','李宁两节改','','梁艺');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.16','ws79','李宁','dx70p','的幸','25 27','李宁两节改','','王渊');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.16','战戟9000','李宁','xb63','尤尼克斯','26 28','sz','预拉10%','李昌贵');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.16','雷霆90new','李宁','bg80p','尤尼克斯','26 28','sz','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.14','龙牙一代','威克多','vbs66n','威克多','26 28','李宁两节改','','窦嘉琦');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.14','天斧77','尤尼克斯','taan80','泰昂','26 28','尤尼克斯四节','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.13','天斧88dtour','尤尼克斯','ab','尤尼克斯','26 28','尤尼克斯四节','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.13','雷霆90new','李宁','训练线','未知','26 28','李宁两节改','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.11','神速 瑶光','威克多','vbs66n','威克多','26 28','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.5','突袭 9','李宁','js63','熏风','26 28','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('11.3','西瓜刀','威克多','华羽水晶','华羽','26 28','李宁两节改','','窦嘉琦');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('10.30','战戟小马达','李宁','bgas','尤尼克斯','25 27','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('10.28','战戟 6000','李宁','未知','未知','26 27','李宁两节改','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('10.25','龙牙一代','威克多','vbs66n','威克多','26 28','李宁两节改','','窦嘉琦');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('10.16','神速 瑶光','威克多','xb65','尤尼克斯','26 28','sz','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('10.8','战戟小马达','李宁','n65','尤尼克斯','26 28','sz','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('10.8','龙牙一代','威克多','vbs66n','威克多','27 28','李宁两节改','','窦嘉琦');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','龙牙二代Pro','威克多','xb63','尤尼克斯','26 28','尤尼克斯四节','','王渊');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','战戟9000','李宁','xb63','尤尼克斯','26 28','sz','预拉10%','李昌贵');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','驭 12','威克多','bg95','尤尼克斯','26 28','李宁两节改','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','wong 明','wong','wong80','wong','26 28','sz','','史蒂夫');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','天斧88dtour','尤尼克斯','cx63','爱坤','26 28','李宁两节改','','紫洋葱');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','战戟9000','李宁','kzn z65','科祖纳','26 28','sz','预拉10%','李昌贵');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','战戟9000','李宁','kzn z66','科祖纳','26 28','李宁两节改','','李昌贵');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','龙牙二代Pro','威克多','kzn z63x','科祖纳','26 28','尤尼克斯四节','','王渊');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','龙牙二代Pro','威克多','bg80','尤尼克斯','26 28','尤尼克斯四节','','王渊');
INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner) VALUES ('忘了','雷霆 50','李宁','vbs66n','威克多','25 27','尤尼克斯四节','','靳恒怡');

-- ============ 种子数据（当前球线库存） ============
INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES ('尤尼克斯','bg80p','0.68mm',1,'根','');
INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES ('威克多','vs-100','',2,'根','白 1 / 蓝 1');
INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES ('尤尼克斯','ion-68','0.68mm',1,'根','');
INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES ('尤尼克斯','ti63p','0.63mm',1,'根','');
INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES ('熏风','js63','0.63mm',4,'根','');
INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES ('熏风','js65','0.65mm',1,'根','');
INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES ('杂牌','0.63 训练线','0.63mm',2,'根','');
INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES ('普瑞','蛇线','',1,'根','');
INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES ('普瑞','狼线','',1,'根','');
