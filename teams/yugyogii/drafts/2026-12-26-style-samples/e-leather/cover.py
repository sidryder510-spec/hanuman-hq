import cv2, numpy as np, post
p = cv2.imread('cover_t.png')[..., 2::-1].astype(np.float32) / 255
c = post.light(p, [[480, 760, 1.25, 720, .42], [780, 1080, .5, 420, .3], [540, 1500, .45, 420, .2], {'c': [.86, .94, 1.12]}])
cv2.imwrite('cover.png', (np.clip(c, 0, 1) * 255).astype(np.uint8)[..., ::-1])
