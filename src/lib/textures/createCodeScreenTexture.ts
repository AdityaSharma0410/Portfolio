import * as THREE from "three";

function drawLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string,
  fontSize = 22
) {
  ctx.fillStyle = color;
  ctx.font = `500 ${fontSize}px "Geist Mono", "Consolas", "Courier New", monospace`;
  ctx.fillText(text, x, y);
}

export function createCodeScreenTexture(anisotropy = 16): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    fallback.needsUpdate = true;
    return fallback;
  }

  ctx.fillStyle = "#0d1117";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#161b22";
  ctx.fillRect(0, 0, canvas.width, 56);

  const lights = ["#ff5f57", "#febc2e", "#28c840"];
  lights.forEach((color, index) => {
    ctx.beginPath();
    ctx.arc(40 + index * 40, 28, 12, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  drawLine(ctx, "UserService.java — portfolio-backend", 120, 36, "#8b949e", 18);

  drawLine(ctx, "@RestController", 48, 116, "#ff7b72");
  drawLine(ctx, '@RequestMapping("/api/users")', 48, 164, "#ff7b72");
  drawLine(ctx, "public class ", 48, 212, "#d2a8ff");
  drawLine(ctx, "UserController", 250, 212, "#ffa657");
  drawLine(ctx, "{", 48, 260, "#c9d1d9");
  drawLine(ctx, "@Autowired", 88, 308, "#ff7b72");
  drawLine(ctx, "private UserService userService;", 88, 356, "#d2a8ff");
  drawLine(ctx, '@GetMapping("/{id}")', 88, 404, "#ff7b72");
  drawLine(ctx, "public ResponseEntity<UserDto> getUser(@PathVariable Long id) {", 88, 452, "#d2a8ff");
  drawLine(ctx, "return ResponseEntity.ok(userService.findById(id));", 128, 500, "#ff7b72");
  drawLine(ctx, "}", 88, 548, "#c9d1d9");
  drawLine(ctx, "}", 48, 596, "#c9d1d9");

  ctx.fillStyle = "#161b22";
  ctx.strokeStyle = "#30363d";
  ctx.lineWidth = 2;
  ctx.fillRect(1040, 100, 200, 640);
  ctx.strokeRect(1040, 100, 200, 640);
  drawLine(ctx, "OUTLINE", 1060, 140, "#8b949e", 16);
  drawLine(ctx, "UserController", 1060, 192, "#58a6ff", 18);
  drawLine(ctx, "getUser()", 1080, 232, "#8b949e", 16);
  drawLine(ctx, "UserService", 1060, 280, "#58a6ff", 18);
  drawLine(ctx, "UserRepository", 1060, 328, "#58a6ff", 18);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}
