import sys, os, cv2, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import post
r = sys.argv[1]; p = cv2.imread(r + '_t.png')[..., 2::-1].astype(np.float32) / 255
c = (np.clip(post.light(p, [[540, 800, 1.35, 820, .3], [540, 1300, .5, 480, .1], {'c': [.96, 1., 1.1]}]), 0, 1) * 255).astype(np.uint8)[..., ::-1]
cv2.imwrite(r + '.jpg', c, [1, 93]); o = cv2.resize(c, (540, 960)); a = o[120:840]; z = np.zeros((960, 540, 3), np.uint8); b = z.copy(); z[:720] = a; b[:540] = o[210:750]; cv2.imwrite(r + '_chk.jpg', np.hstack([o, z, b]))
