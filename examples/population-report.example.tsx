/**
 * @erp/report-ui — example report for ERP Agent.
 * Copy to: erp-react-semi/src/reports/generated/population-structure.report.tsx
 */
import {
  Stack, Row, H1, H2, Text, Card, CardHeader, CardBody,
  Divider, Stat, LineChart, BarChart, Table, Button,
  useReportState,
} from "@erp/report-ui";

const AGING_YEARS = ["1950", "1970", "1990", "2010", "2024", "2050", "2100"];
const AGING = {
  日本: [4.9, 7.1, 12.0, 23.0, 29.9, 37.5, 35.8],
  中国: [4.5, 3.9, 5.6, 8.4, 14.3, 30.1, 33.0],
  美国: [8.1, 9.8, 12.5, 13.0, 18.0, 22.5, 23.2],
};

const REGIONS = [
  { region: "撒哈拉以南非洲", value: 880 },
  { region: "南亚", value: 340 },
  { region: "东亚", value: -210 },
  { region: "欧洲", value: -35 },
];

export default function PopulationStructureReport() {
  const [year, setYear] = useReportState("pyramidYear", "2024");

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 900 }}>
      <div>
        <H1>全球人口结构变迁 1950–2100</H1>
        <Text tone="secondary">UN WPP 2024 · 中等变体 · 示例报告</Text>
      </div>

      <Card>
        <CardHeader>数据来源与方法论</CardHeader>
        <CardBody>
          <Row gap={16} wrap>
            <Stat label="数据来源" value="联合国人口司" />
            <Stat label="覆盖" value="237 国/地区" />
            <Stat label="时间跨度" value="1950–2100" />
          </Row>
        </CardBody>
      </Card>

      <Divider />

      <div>
        <H2>1. 老龄化率趋势（65+ 占比）</H2>
        <Card>
          <CardBody>
            <LineChart
              categories={AGING_YEARS}
              series={Object.entries(AGING).map(([name, data]) => ({ name, data }))}
              height={280}
              valueSuffix="%"
              referenceLines={[
                { value: 7, label: "老龄化 7%", tone: "warning" },
                { value: 14, label: "老年化 14%", tone: "warning" },
                { value: 21, label: "超老龄 21%", tone: "danger" },
              ]}
            />
            <Text tone="tertiary" size="small" style={{ marginTop: 8 }}>
              来源：UN WPP 2024 中等变体
            </Text>
          </CardBody>
        </Card>
      </div>

      <div>
        <H2>2. 区域人口增长贡献（2024–2050）</H2>
        <Card>
          <CardBody>
            <BarChart
              categories={REGIONS.map((r) => r.region)}
              series={[{ name: "净变化（百万人）", data: REGIONS.map((r) => r.value) }]}
              horizontal
              valueSuffix="M"
              height={220}
            />
          </CardBody>
        </Card>
      </div>

      <Row gap={6}>
        {["1950", "2024", "2050", "2100"].map((y) => (
          <Button key={y} variant={year === y ? "primary" : "ghost"} onClick={() => setYear(y)}>
            {y}
          </Button>
        ))}
      </Row>
      <Text tone="secondary" size="small">当前选中年份：{year}（状态由 useReportState 保持）</Text>

      <Card>
        <CardHeader>关键转折点</CardHeader>
        <CardBody>
          <Table
            headers={["国家", "超老龄（21%）", "备注"]}
            rows={[
              ["日本", "2007", "全球最早进入超老龄"],
              ["中国", "约 2035", "老龄化速度约 23 年"],
              ["美国", "约 2035", "7%→14% 用时 69 年"],
            ]}
          />
        </CardBody>
      </Card>
    </Stack>
  );
}
