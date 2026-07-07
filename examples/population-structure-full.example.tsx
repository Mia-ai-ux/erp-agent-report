/**
 * Full population report — visual reference for @erp/report-ui reports.
 * Copy to: src/reports/generated/population-structure-full.report.tsx
 */
import {
  Stack, Row, Grid, H1, H2, Text, Card, CardHeader, CardBody,
  Divider, Stat, LineChart, BarChart, Table, Button,
  PopulationPyramid, ScatterPlot, DividendTimeline, computeDividendWindow,
  incomeGroupColors, defaultPyramidCountryColors,
  useReportState,
} from "@erp/report-ui";

const AGE_GROUPS = [
  "0-4", "5-9", "10-14", "15-19", "20-24", "25-29", "30-34", "35-39",
  "40-44", "45-49", "50-54", "55-59", "60-64", "65-69", "70-74", "75-79",
  "80-84", "85+",
];

type PyramidData = { male: number[]; female: number[] };

const PYRAMID_DATA: Record<string, Record<string, PyramidData>> = {
  "1950": {
    中国: { male: [6.8,5.6,5.0,4.5,4.0,3.5,3.0,2.6,2.2,1.8,1.5,1.2,0.9,0.6,0.4,0.2,0.1,0.0], female: [6.4,5.3,4.7,4.3,3.9,3.4,2.9,2.5,2.1,1.7,1.4,1.1,0.8,0.6,0.3,0.2,0.1,0.0] },
    印度: { male: [7.2,6.0,5.2,4.6,4.0,3.5,3.0,2.6,2.2,1.8,1.4,1.1,0.8,0.5,0.3,0.2,0.1,0.0], female: [6.8,5.7,4.9,4.3,3.8,3.3,2.9,2.5,2.1,1.7,1.3,1.0,0.7,0.5,0.3,0.1,0.1,0.0] },
    美国: { male: [5.4,4.4,3.8,3.5,3.8,4.0,3.9,3.7,3.5,3.2,2.8,2.3,1.9,1.5,1.1,0.7,0.3,0.1], female: [5.2,4.2,3.6,3.4,3.7,3.9,3.8,3.6,3.4,3.1,2.7,2.3,1.9,1.5,1.1,0.8,0.4,0.2] },
    日本: { male: [6.5,5.8,5.5,5.2,4.8,4.0,3.2,2.5,2.8,2.6,2.2,1.7,1.3,1.0,0.6,0.3,0.1,0.0], female: [6.2,5.5,5.2,5.0,4.7,4.0,3.1,2.5,2.7,2.5,2.2,1.8,1.4,1.0,0.7,0.4,0.2,0.1] },
  },
  "2024": {
    中国: { male: [2.2,2.6,2.8,3.0,3.2,3.4,3.6,3.8,4.2,4.5,4.2,3.8,3.5,3.0,2.2,1.3,0.7,0.3], female: [2.0,2.4,2.6,2.8,3.0,3.2,3.4,3.6,4.0,4.3,4.0,3.6,3.3,2.8,2.1,1.4,0.8,0.4] },
    印度: { male: [4.4,4.5,4.6,4.7,4.6,4.4,4.1,3.7,3.3,2.9,2.5,2.1,1.7,1.3,0.9,0.6,0.3,0.1], female: [4.0,4.2,4.3,4.4,4.3,4.1,3.8,3.5,3.1,2.7,2.3,1.9,1.6,1.2,0.8,0.5,0.3,0.1] },
    美国: { male: [2.9,3.0,3.1,3.1,3.3,3.4,3.3,3.2,3.1,3.2,3.3,3.2,3.1,2.8,2.2,1.6,1.0,0.5], female: [2.8,2.9,3.0,3.0,3.2,3.3,3.2,3.1,3.0,3.1,3.2,3.2,3.2,3.0,2.5,1.9,1.3,0.8] },
    日本: { male: [1.9,2.0,2.2,2.3,2.5,2.7,3.0,3.1,3.0,3.2,3.4,3.5,3.6,3.8,3.4,2.8,1.9,1.1], female: [1.8,1.9,2.1,2.2,2.4,2.5,2.8,2.9,2.9,3.0,3.2,3.3,3.5,3.8,3.6,3.2,2.6,1.8] },
  },
  "2050": {
    中国: { male: [1.8,1.9,2.0,2.1,2.2,2.3,2.5,2.7,2.9,3.1,3.3,3.5,3.8,3.6,3.2,2.7,2.0,1.2], female: [1.7,1.8,1.9,2.0,2.1,2.2,2.3,2.5,2.7,2.9,3.1,3.3,3.6,3.5,3.2,2.9,2.4,1.8] },
    印度: { male: [3.3,3.4,3.5,3.7,3.8,3.9,4.0,4.0,3.9,3.7,3.4,3.0,2.5,2.0,1.5,1.0,0.5,0.2], female: [3.1,3.2,3.3,3.5,3.6,3.7,3.8,3.8,3.7,3.5,3.2,2.8,2.4,1.9,1.4,1.0,0.6,0.3] },
    美国: { male: [2.8,2.8,2.9,2.9,3.0,3.0,3.1,3.1,3.1,3.0,3.0,3.0,2.9,2.8,2.5,2.1,1.5,0.8], female: [2.7,2.7,2.8,2.8,2.9,2.9,3.0,3.0,3.0,2.9,2.9,3.0,3.0,2.9,2.7,2.4,1.9,1.3] },
    日本: { male: [1.7,1.7,1.8,1.8,1.9,2.0,2.1,2.2,2.3,2.4,2.6,2.8,2.9,3.0,3.2,3.3,2.9,2.2], female: [1.6,1.6,1.7,1.7,1.8,1.9,2.0,2.1,2.2,2.3,2.4,2.6,2.8,3.0,3.2,3.5,3.4,3.2] },
  },
};

const PYRAMID_YEARS = Object.keys(PYRAMID_DATA);
const PYRAMID_COUNTRIES = ["中国", "印度", "美国", "日本"] as const;
const PYRAMID_COLORS: Record<string, string> = {
  中国: defaultPyramidCountryColors[0],
  印度: defaultPyramidCountryColors[1],
  美国: defaultPyramidCountryColors[2],
  日本: defaultPyramidCountryColors[3],
};

const AGING_YEARS = ["1950","1960","1970","1980","1990","2000","2010","2020","2024","2030","2040","2050","2060","2070","2080","2090","2100"];
const AGING_DATA: Record<string, number[]> = {
  日本: [4.9,5.7,7.1,9.1,12.0,17.2,23.0,28.4,29.9,31.2,35.3,37.5,38.1,37.8,37.2,36.5,35.8],
  中国: [4.5,4.0,3.9,4.7,5.6,7.0,8.4,12.0,14.3,18.2,24.8,30.1,33.5,34.2,34.0,33.5,33.0],
  美国: [8.1,9.2,9.8,11.3,12.5,12.4,13.0,16.6,18.0,20.5,21.8,22.5,23.0,23.5,23.8,23.5,23.2],
  印度: [3.1,3.2,3.3,3.5,3.8,4.4,5.1,6.6,7.2,8.8,11.5,14.8,18.2,21.5,24.0,26.0,27.5],
};

const SCATTER_DATA = [
  { id: "Japan", label: "日本", x: 92, y: 1.2, group: "High" },
  { id: "S.Korea", label: "韩国", x: 81, y: 0.7, group: "High" },
  { id: "Israel", label: "以色列", x: 93, y: 2.9, group: "High", highlight: true },
  { id: "China", label: "中国", x: 65, y: 1.0, group: "Upper-middle" },
  { id: "India", label: "印度", x: 36, y: 2.0, group: "Lower-middle" },
  { id: "Nigeria", label: "尼日利亚", x: 54, y: 5.1, group: "Lower-middle" },
  { id: "Niger", label: "尼日尔", x: 17, y: 6.7, group: "Low" },
];

const INCOME_ZH: Record<string, string> = {
  High: "高收入",
  "Upper-middle": "中高收入",
  "Lower-middle": "中低收入",
  Low: "低收入",
};

const DIVIDEND_YEARS = AGING_YEARS;
const WORKING_AGE: Record<string, number[]> = {
  中国: [59.2,56.5,56.8,61.5,66.7,68.5,72.6,70.3,68.8,65.5,60.2,56.5,53.8,53.5,54.0,54.5,55.0],
  印度: [57.0,55.5,55.8,57.0,59.0,61.5,65.0,67.8,68.5,69.5,69.8,68.0,65.5,63.0,61.0,59.5,58.5],
  日本: [59.6,64.1,68.8,67.3,69.5,68.0,63.8,59.2,58.5,57.5,54.0,51.5,51.0,51.5,52.5,53.0,53.5],
  巴西: [55.0,54.0,55.5,57.5,60.8,64.5,67.8,69.5,69.0,68.0,65.5,62.0,58.5,56.5,56.0,56.5,57.0],
  尼日利亚: [55.0,53.5,52.0,51.5,51.5,52.0,53.0,53.8,54.0,54.5,55.5,57.5,60.0,62.5,64.5,65.0,64.5],
  美国: [65.0,60.0,62.0,66.0,66.0,66.2,66.8,64.8,64.0,63.0,61.5,60.5,60.0,59.5,59.5,60.0,60.0],
};

const DIVIDEND_LABELS: Record<string, string> = {
  中国: "中国", 印度: "印度", 日本: "日本", 巴西: "巴西", 尼日利亚: "尼日利亚", 美国: "美国",
};

const REGIONAL_GROWTH = [
  { region: "撒哈拉以南非洲", value: 880 },
  { region: "南亚", value: 340 },
  { region: "中东北非", value: 190 },
  { region: "东南亚", value: 95 },
  { region: "北美", value: 55 },
  { region: "拉丁美洲", value: 35 },
  { region: "大洋洲", value: 18 },
  { region: "中亚", value: 25 },
  { region: "欧洲", value: -35 },
  { region: "东亚", value: -210 },
];

export default function PopulationStructureFullReport() {
  const [selectedYear, setSelectedYear] = useReportState("pyramidYear", "2024");

  const dividendRows = (["中国", "印度", "日本", "巴西", "尼日利亚", "美国"] as const).map((key) => ({
    label: DIVIDEND_LABELS[key],
    window: computeDividendWindow(DIVIDEND_YEARS, WORKING_AGE[key]),
  }));

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 900 }}>
      <div>
        <H1>全球人口结构变迁 1950–2100</H1>
        <Text tone="secondary" style={{ marginTop: 4 }}>
          基于联合国《世界人口展望 2024》（第 28 版）— 中等变体预测
        </Text>
      </div>

      <Card>
        <CardHeader>数据来源与预测方法论</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Row gap={16} wrap>
              <Stat label="数据来源" value="联合国 DESA 人口司" />
              <Stat label="版本" value="WPP 2024（2024.7）" />
              <Stat label="覆盖范围" value="237 个国家/地区" />
              <Stat label="时间跨度" value="1950 – 2100" />
            </Row>
            <Divider />
            <Text tone="secondary" size="small">
              预测方法：队列要素人口预测法（CCMPP）。所有数据均为概率预测的中等（中位数）变体。
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Divider />

      <div>
        <H2>1. 人口金字塔对比</H2>
        <Text tone="secondary" size="small" style={{ marginBottom: 12 }}>
          年龄-性别结构展示从「金字塔型」到「倒金字塔型」的结构性转变
        </Text>
        <Row gap={6} wrap style={{ marginBottom: 12 }}>
          {PYRAMID_YEARS.map((yr) => (
            <Button key={yr} variant={selectedYear === yr ? "primary" : "ghost"} onClick={() => setSelectedYear(yr)}>
              {yr}
            </Button>
          ))}
        </Row>
        <Card>
          <CardBody>
            <Grid columns={4} gap={8}>
              {PYRAMID_COUNTRIES.map((c) => (
                <PopulationPyramid
                  key={c}
                  data={PYRAMID_DATA[selectedYear][c]}
                  country={c}
                  color={PYRAMID_COLORS[c]}
                />
              ))}
            </Grid>
            <Text tone="tertiary" size="small" style={{ marginTop: 8, textAlign: "center" }}>
              柱长表示占总人口百分比。左 = 男性，右 = 女性。来源：UN WPP 2024。
            </Text>
          </CardBody>
        </Card>
      </div>

      <Divider />

      <div>
        <H2>2. 老龄化率趋势：65 岁以上人口占比</H2>
        <Text tone="secondary" size="small" style={{ marginBottom: 12 }}>
          各国 65 岁及以上人口占总人口比例 — 标注关键老龄化阈值
        </Text>
        <Card>
          <CardBody>
            <LineChart
              categories={AGING_YEARS}
              series={Object.entries(AGING_DATA).map(([name, data]) => ({ name, data }))}
              height={320}
              valueSuffix="%"
              referenceLines={[
                { value: 7, label: "老龄化（7%）", tone: "warning" },
                { value: 14, label: "老年化（14%）", tone: "warning" },
                { value: 21, label: "超老龄（21%）", tone: "danger" },
              ]}
            />
          </CardBody>
        </Card>
      </div>

      <Divider />

      <div>
        <H2>3. 生育率 vs 城市化率（2024）</H2>
        <Text tone="secondary" size="small" style={{ marginBottom: 12 }}>
          两者呈显著负相关。异常值：以色列高收入但保持高生育率。
        </Text>
        <Card>
          <CardBody>
            <ScatterPlot
              data={SCATTER_DATA}
              groupColors={incomeGroupColors}
              groupLabels={INCOME_ZH}
              xLabel="城市化率（%）"
              yLabel="总和生育率（孩/妇）"
              referenceLine={{ value: 2.1, label: "更替水平：2.1" }}
            />
          </CardBody>
        </Card>
      </div>

      <Divider />

      <div>
        <H2>4. 人口红利窗口期</H2>
        <Text tone="secondary" size="small" style={{ marginBottom: 12 }}>
          劳动年龄人口（15–64 岁）占比超过 65% 的时期
        </Text>
        <Card>
          <CardBody>
            <DividendTimeline rows={dividendRows} />
          </CardBody>
        </Card>
        <Card style={{ marginTop: 12 }}>
          <CardBody>
            <LineChart
              categories={DIVIDEND_YEARS}
              series={[
                { name: "中国", data: WORKING_AGE.中国 },
                { name: "印度", data: WORKING_AGE.印度 },
                { name: "日本", data: WORKING_AGE.日本 },
                { name: "尼日利亚", data: WORKING_AGE.尼日利亚 },
              ]}
              height={240}
              valueSuffix="%"
              referenceLines={[{ value: 65, label: "红利阈值（65%）", tone: "info" }]}
              beginAtZero={false}
              yMin={45}
              yMax={75}
            />
          </CardBody>
        </Card>
      </div>

      <Divider />

      <div>
        <H2>5. 区域人口增长贡献（2024–2050）</H2>
        <Text tone="secondary" size="small" style={{ marginBottom: 12 }}>
          2050 年前全球净增约 18 亿人。撒哈拉以南非洲贡献近一半新增人口。
        </Text>
        <Card>
          <CardBody>
            <BarChart
              categories={REGIONAL_GROWTH.map((r) => r.region)}
              series={[{ name: "净变化（百万人）", data: REGIONAL_GROWTH.map((r) => r.value) }]}
              height={300}
              horizontal
              valueSuffix="M"
            />
          </CardBody>
        </Card>
      </div>

      <Text tone="quaternary" size="small" style={{ textAlign: "center", marginTop: 12 }}>
        联合国（2024）。《世界人口展望 2024》。所有预测均为中等（中位数）变体。
      </Text>
    </Stack>
  );
}
