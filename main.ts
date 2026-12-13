input.onButtonPressed(Button.A, function () {
    doSomething()
    PUSHER_A.change(LedSpriteProperty.X, 0.1)
})
function doSomething () {
    if (PUSHER_A.get(LedSpriteProperty.X) == 4) {
        PUSHER_A.delete()
        PUSHER_B.delete()
        basic.showString("OMG A WINS!!")
    } else if (PUSHER_B.get(LedSpriteProperty.X) == 0) {
        PUSHER_A.delete()
        PUSHER_B.delete()
        basic.showString("OMG B WINS!!")
    }
}
input.onButtonPressed(Button.B, function () {
    doSomething()
    PUSHER_B.change(LedSpriteProperty.X, -0.1)
})
let PUSHER_B: game.LedSprite = null
let PUSHER_A: game.LedSprite = null
PUSHER_A = game.createSprite(0, 2)
PUSHER_B = game.createSprite(4, 2)
