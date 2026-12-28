tree-d786b6d5fe7665da / run2,gate2 / task-38→57，initial-map 画面反馈。

12. L106、110、245：Game.java:191–208,244–247,259–274,280–307 下一 step 创建新场景，同帧先 update 再 draw，首次绘雾前即可请求调度。
13. L114：Tilemap.java:55–72,105–127,174–195 已入缓冲的水格仍更新，needsRender 不等同于最终绘制。
14. 建议 L108：CellSelector.java:27–45、GameScene.java:791–797、Hero.java:1436–1504 的点击取消与分派条件。
