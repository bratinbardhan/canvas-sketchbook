import turtle


def draw_mandala():
    screen = turtle.Screen()
    screen.bgcolor("#F9F6F0")
    t = turtle.Turtle()
    t.speed(0)
    t.hideturtle()

    palette = ["#2C6E49", "#4C956C", "#BC6C25", "#606C38"]
    for i in range(36):
        t.color(palette[i % len(palette)])
        t.circle(95)
        t.right(10)

    screen.mainloop()


if __name__ == "__main__":
    draw_mandala()
