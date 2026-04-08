var personaggio = {

update: function() {
    var oldX = this.x;
    var oldY = this.y;

    this.x += this.speedX;
    this.y += this.speedY;

    var maxX = myGameArea.canvas.width - this.width;
    var maxY = myGameArea.canvas.height - this.height;

    this.x = Math.max(0, Math.min(this.x, maxX));
    this.y = Math.max(0, Math.min(this.y, maxY));

    var isMoving = this.x !== oldX || this.y !== oldY;

    if (!isMoving) {
      this.contaFrame = 0;
      this.actualFrame = 0;
      this.image = this.imageList[this.actualFrame];
      return;
    }

    this.contaFrame++;
    if (this.contaFrame >= this.frameDelay) {
      this.contaFrame = 0;
      this.actualFrame = (1 + this.actualFrame) % this.imageList.length;
      this.image = this.imageList[this.actualFrame];
    }
  },

  loadImages: function() {
    for (var imgPath of running) {
      var img = new Image(this.width, this.height);
      img.src = imgPath;
      this.imageList.push(img);
    }
    this.image = this.imageList[this.actualFrame];
  }
};

var controlsState = {
  left: false,
  right: false,
  up: false,
  down: false,
};

function refreshSpeed() {
  personaggio.speedX = (controlsState.right ? personaggio.speedStep : 0) - (controlsState.left ? personaggio.speedStep : 0);
  personaggio.speedY = (controlsState.down ? personaggio.speedStep : 0) - (controlsState.up ? personaggio.speedStep : 0);
}

function setControlDirection(direction, pressed) {
  controlsState[direction] = pressed;
  refreshSpeed();
}

function wireControl(buttonId, direction) {
  var button = document.getElementById(buttonId);
  if (!button) {
    return;
  }

  button.addEventListener("mousedown", function() {
    setControlDirection(direction, true);
  });

  button.addEventListener("mouseup", function() {
    setControlDirection(direction, false);
  });

  button.addEventListener("mouseleave", function() {
    setControlDirection(direction, false);
  });

  button.addEventListener("touchstart", function(event) {
    event.preventDefault();
    setControlDirection(direction, true);
  }, { passive: false });

  button.addEventListener("touchend", function() {
    setControlDirection(direction, false);
  });

  button.addEventListener("touchcancel", function() {
    setControlDirection(direction, false);
  });
}

function setupControls() {
  wireControl("btnLeft", "left");
  wireControl("btnRight", "right");
  wireControl("btnUp", "up");
  wireControl("btnDown", "down");
}