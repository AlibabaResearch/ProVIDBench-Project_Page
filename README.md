# ProVIDBench

**[Beyond Simplified Scenarios: Diagnosing Commonsense Violations in Production-Oriented Video Generation](assets/ProVIDBench-arXiv.pdf)**

Shubo Lin, Yuyang Wanyan, Shanshan Zhao, Shiyin Lu, Weiming Hu, Qing-Guo Chen, Zhao Xu, Weihua Luo, and Jin Gao

**ProVIDBench** evaluates how well video critics can locate and explain commonsense violations in videos generated from multi-shot scripts. Experts annotated 633 issues in 180 videos across four domains — film, advertising, education, and animation & gaming. Each annotation describes the issue and marks when it begins and ends.

We introduce **ProVIDScope**, a multi-agent system that checks suspected violations by asking neutral questions about short video clips. We use its annotations on 3,124 generated videos to build **ProVID-Train** and train **ProVIDCritic-9B**, a model that identifies and explains violations in a single response.
