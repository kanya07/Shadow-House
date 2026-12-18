(function (root) {
  const SH = (root.ShadowHouse = root.ShadowHouse || {});

  class Renderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.lightCanvas =
        typeof document !== "undefined" ? document.createElement("canvas") : null;
      if (this.lightCanvas) {
        this.lightCanvas.width = SH.CONSTANTS.CANVAS_WIDTH;
        this.lightCanvas.height = SH.CONSTANTS.CANVAS_HEIGHT;
        this.lightCtx = this.lightCanvas.getContext("2d");
      }
    }

    drawFloorAndDrafts(ctx, state) {
      const C = SH.CONSTANTS;
      ctx.fillStyle = C.COLORS.floorBase;
      ctx.fillRect(0, 0, C.CANVAS_WIDTH, C.CANVAS_HEIGHT);

      // Wood plank pattern
      ctx.fillStyle = C.COLORS.floorPlank;
      const plankH = 28;
      for (let y = C.WALL_THICKNESS; y < C.CANVAS_HEIGHT - C.WALL_THICKNESS; y += plankH) {
        if (Math.floor(y / plankH) % 2 === 0) {
          ctx.fillRect(C.WALL_THICKNESS, y, C.CANVAS_WIDTH - C.WALL_THICKNESS * 2, plankH - 2);
        }
      }

      ctx.strokeStyle = C.COLORS.floorLine;
      ctx.lineWidth = 1;
      for (let y = C.WALL_THICKNESS; y < C.CANVAS_HEIGHT - C.WALL_THICKNESS; y += plankH) {
        ctx.beginPath();
        ctx.moveTo(C.WALL_THICKNESS, y);
        ctx.lineTo(C.CANVAS_WIDTH - C.WALL_THICKNESS, y);
        ctx.stroke();
      }

      // Cold draft zones
      (state.level.drafts || []).forEach((d) => {
        ctx.save();
        ctx.fillStyle = C.COLORS.draftColor;
        ctx.fillRect(d.x, d.y, d.w, d.h);
        ctx.strokeStyle = "rgba(147, 197, 253, 0.45)";
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(d.x, d.y, d.w, d.h);
        ctx.fillStyle = "rgba(191, 219, 254, 0.7)";
        ctx.font = "bold 12px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("COLD DRAFT", d.x + d.w / 2, d.y + 18);
        ctx.restore();
      });
    }

    drawWalls(ctx, state) {
      const C = SH.CONSTANTS;
      const T = C.WALL_THICKNESS;

      // Outer border walls
      ctx.fillStyle = C.COLORS.wallFill;
      ctx.fillRect(0, 0, C.CANVAS_WIDTH, T);
      ctx.fillRect(0, C.CANVAS_HEIGHT - T, C.CANVAS_WIDTH, T);
      ctx.fillRect(0, 0, T, C.CANVAS_HEIGHT);
      ctx.fillRect(C.CANVAS_WIDTH - T, 0, T, C.CANVAS_HEIGHT);

      // Static inner walls
      state.level.walls.forEach((w) => {
        ctx.fillStyle = C.COLORS.wallFill;
        ctx.fillRect(w.x, w.y, w.w, w.h);
        ctx.fillStyle = C.COLORS.wallTop;
        ctx.fillRect(w.x + 2, w.y + 2, Math.max(0, w.w - 4), Math.min(6, w.h - 2));
        ctx.strokeStyle = C.COLORS.wallBorder;
        ctx.lineWidth = 2;
        ctx.strokeRect(w.x, w.y, w.w, w.h);
      });

      // Shifting walls with track rails & warning telegraph
      state.shiftingWalls.forEach((sw) => {
        ctx.save();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
        ctx.setLineDash([4, 5]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sw.x1 + sw.w / 2, sw.y1 + sw.h / 2);
        ctx.lineTo(sw.x2 + sw.w / 2, sw.y2 + sw.h / 2);
        ctx.stroke();
        ctx.restore();

        const blink = sw.warning && Math.floor(state.elapsed * 12) % 2 === 0;
        ctx.fillStyle = blink ? C.COLORS.shiftWallWarn : C.COLORS.shiftWallFill;
        ctx.fillRect(sw.x, sw.y, sw.w, sw.h);
        ctx.strokeStyle = sw.warning ? "#fde047" : "#6d5590";
        ctx.lineWidth = sw.warning ? 2.5 : 2;
        ctx.strokeRect(sw.x, sw.y, sw.w, sw.h);
      });
    }

    drawDoor(ctx, state) {
      const C = SH.CONSTANTS;
      const d = state.level.door;
      ctx.save();
      ctx.fillStyle = state.doorUnlocked ? C.COLORS.doorOpen : C.COLORS.doorLocked;
      ctx.fillRect(d.x, d.y, d.w, d.h);
      ctx.strokeStyle = state.doorUnlocked ? "#dcfce7" : "#9ca3af";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(d.x, d.y, d.w, d.h);

      ctx.fillStyle = state.doorUnlocked ? "#052e16" : "#1f2937";
      ctx.font = "bold 11px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(state.doorUnlocked ? "EXIT" : "LOCK", d.x + d.w / 2, d.y + d.h / 2 + 4);
      ctx.restore();
    }

    drawLampsBreakersClues(ctx, state) {
      const C = SH.CONSTANTS;

      // Lamps
      state.lamps.forEach((lamp) => {
        ctx.save();
        if (lamp.active) {
          const glowR = 32 + Math.sin(lamp.flickerPhase) * 3;
          const grad = ctx.createRadialGradient(lamp.x, lamp.y, 4, lamp.x, lamp.y, glowR);
          grad.addColorStop(0, "rgba(253, 230, 138, 0.55)");
          grad.addColorStop(1, "rgba(251, 191, 36, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(lamp.x, lamp.y, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Charge arc ring
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(lamp.x, lamp.y, lamp.r + 5, 0, Math.PI * 2);
        ctx.stroke();

        if (lamp.charge > 0) {
          ctx.strokeStyle = lamp.charge < 30 ? "#f87171" : C.COLORS.lampOn;
          ctx.beginPath();
          ctx.arc(
            lamp.x,
            lamp.y,
            lamp.r + 5,
            -Math.PI / 2,
            -Math.PI / 2 + (Math.PI * 2 * lamp.charge) / 100
          );
          ctx.stroke();
        }

        ctx.fillStyle = lamp.active ? C.COLORS.lampOn : C.COLORS.lampOff;
        ctx.beginPath();
        ctx.arc(lamp.x, lamp.y, lamp.r - 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2;
        ctx.stroke();

        if (!lamp.active || lamp.charge < 35) {
          ctx.fillStyle = "#fef08a";
          ctx.font = "bold 10px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(lamp.active ? "LOW" : "OFF", lamp.x, lamp.y - lamp.r - 9);
        }
        ctx.restore();
      });

      // Breaker boxes
      state.breakers.forEach((brk) => {
        ctx.save();
        const ready = brk.cooldown <= 0;
        ctx.fillStyle = ready ? C.COLORS.breakerFill : "#475569";
        ctx.fillRect(brk.x - 13, brk.y - 13, 26, 26);
        ctx.strokeStyle = ready ? "#ffedd5" : "#94a3b8";
        ctx.lineWidth = 2;
        ctx.strokeRect(brk.x - 13, brk.y - 13, 26, 26);

        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 12px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(ready ? "⚡" : Math.ceil(brk.cooldown) + "s", brk.x, brk.y + 4);
        ctx.restore();
      });

      // Clues
      state.clues.forEach((clue) => {
        if (clue.collected) return;
        const bob = Math.sin(state.elapsed * 4 + clue.bobPhase) * 3;
        ctx.save();
        ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
        ctx.beginPath();
        ctx.arc(clue.x, clue.y + bob, clue.r + 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = C.COLORS.clueFill;
        ctx.fillRect(clue.x - 9, clue.y - 11 + bob, 18, 22);
        ctx.strokeStyle = C.COLORS.clueGlow;
        ctx.lineWidth = 2;
        ctx.strokeRect(clue.x - 9, clue.y - 11 + bob, 18, 22);

        ctx.fillStyle = "#082f49";
        ctx.fillRect(clue.x - 5, clue.y - 5 + bob, 10, 2);
        ctx.fillRect(clue.x - 5, clue.y + bob, 10, 2);
        ctx.fillRect(clue.x - 5, clue.y + 5 + bob, 7, 2);
        ctx.restore();
      });
    }

    render(state) {
      const ctx = this.ctx;
      this.drawFloorAndDrafts(ctx, state);
      this.drawWalls(ctx, state);
      this.drawDoor(ctx, state);
      this.drawLampsBreakersClues(ctx, state);
    }
  }

  SH.Renderer = Renderer;
})(typeof globalThis !== "undefined" ? globalThis : window);
