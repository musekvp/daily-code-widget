const now = new Date()
const day = now.getDate()
const month = now.getMonth() + 1
const year = now.getFullYear()
const code = day + month + year

const df = new DateFormatter()
df.dateFormat = "d MMM yyyy"
const dateText = df.string(now)

const widget = new ListWidget()
widget.backgroundColor = new Color("#1c1c1e")

const tomorrow = new Date(year, now.getMonth(), day + 1, 0, 1)
widget.refreshAfterDate = tomorrow

const family = config.widgetFamily

if (family === "accessoryInline") {
  widget.addText("Code " + code)
} else if (family === "accessoryCircular" || family === "accessoryRectangular") {
  const t = widget.addText(String(code))
  t.font = Font.boldSystemFont(22)
  t.centerAlignText()
} else {
  const title = widget.addText("TODAY'S CODE")
  title.font = Font.semiboldSystemFont(12)
  title.textColor = new Color("#8e8e93")
  title.centerAlignText()

  widget.addSpacer(6)

  const codeText = widget.addText(String(code))
  codeText.font = Font.boldSystemFont(44)
  codeText.textColor = Color.white()
  codeText.minimumScaleFactor = 0.5
  codeText.centerAlignText()

  widget.addSpacer(6)

  const dateLine = widget.addText(dateText)
  dateLine.font = Font.systemFont(12)
  dateLine.textColor = new Color("#8e8e93")
  dateLine.centerAlignText()
}

if (config.runsInWidget) {
  Script.setWidget(widget)
} else {
  await widget.presentSmall()
}
Script.complete()
