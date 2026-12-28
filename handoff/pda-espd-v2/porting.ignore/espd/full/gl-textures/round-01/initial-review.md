espd-v2/gl-textures/textures-r1，task-232，round-01/gl-textures.md，SHA256 2ca546a10d838cdba54eae86dc771557bdc7cbf9c75397950925d6b02e67e91a。05:24 初步回报原文，非终审：

tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79 / task-204 / task-232：已领取并核实上游 HEAD、四主类、继承和未截断调用。初步必改有两类：第 28、61–66 行漏 Potion.splash→ItemSprite.pick(image,8,10)→Splash.at(cell,color,5) 后才清火/状态的逻辑与画面边界；第 25–26、62 行漏 RenderedText.clearCache→SmartTexture.delete 的真实字体和语言切换入口。正在校验 Renderer 契约、雾和光芒接口，会在 05:50 前给完整结论。
