input.onButtonPressed(Button.A, function () {
    doSomething()
    doSomething2()
    PUSHER_A.change(LedSpriteProperty.X, 1)
})
function doSomething () {
    if (PUSHER_A.get(LedSpriteProperty.X) == 4) {
        PUSHER_A.delete()
        PUSHER_B.delete()
        basic.showString("OMG A WINS!!")
    }
}
input.onButtonPressed(Button.B, function () {
    doSomething()
    doSomething2()
    PUSHER_B.change(LedSpriteProperty.X, -1)
})
function doSomething2 () {
    if (PUSHER_B.get(LedSpriteProperty.X) == 0) {
        PUSHER_B.delete()
        PUSHER_A.delete()
        basic.showString("OMG B WINS!!")
    }
}
let PUSHER_B: game.LedSprite = null
let PUSHER_A: game.LedSprite = null
PUSHER_A = game.createSprite(0, 2)
PUSHER_B = game.createSprite(4, 2)
