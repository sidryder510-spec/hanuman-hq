import cv2, numpy as np, post
p = cv2.imread('cover_t.png')[..., 2::-1].astype(np.float32) / 255
c = post.light(p, [[560, 800, 1.35, 760, .3], [540, 1330, .45, 420, .1], {'c': [.9, .98, 1.16]}])
cv2.imwrite('cover.png', (np.clip(c, 0, 1) * 255).astype(np.uint8)[..., ::-1])
o = cv2.resize((np.clip(c, 0, 1) * 255).astype(np.uint8)[..., ::-1], (540, 960)); g45 = cv2.resize(o[142:818], (540, 676)); sq = o[210:750]
cv2.imwrite('cov.jpg', np.hstack([o, np.vstack([g45, np.zeros((284, 540, 3), np.uint8)]), np.vstack([sq, np.zeros((420, 540, 3), np.uint8)])]))
