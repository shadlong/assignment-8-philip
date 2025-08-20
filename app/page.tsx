"use client";
import { Typography, Divider, Space, Button } from "antd";

const { Title, Paragraph, Text } = Typography;

export default function Profile() {
  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      {/* Profile Header */}
      <Title>philip</Title>
      <Paragraph>
        Hi, I’m ken, a computer science student who loves learning new
        technologies and building creative projects. I enjoy collaborating with
        others and solving real-world problems through software.
      </Paragraph>
      <Text type="secondary">Student • Tech Enthusiast • Learner</Text>
      <Divider />

      {/* Action Buttons */}
      <Space>
        <Button type="primary">Edit</Button>
        <Button danger>Delete</Button>
        <Button ghost>Cancel</Button>
        <Button disabled>Disabled</Button>
      </Space>
      <Divider />

      {/* About Section */}
      <Title level={4}>About Me</Title>
      <Paragraph>
        In my free time, I enjoy playing games and exploring new music genres.
      </Paragraph>
      <Paragraph>
        I’m passionate about web development and aspire to build impactful apps
        that make people’s lives easier.
      </Paragraph>
      <Paragraph>
        My long-term goal is to work on projects that combine technology and
        education to help others learn.
      </Paragraph>
      <Divider />

      {/* Footer Section */}
      <Space direction="vertical">
        <Text copyable>philip@email.com</Text>
        <Text editable>“Tetap santai , kapan saja”</Text>
      </Space>
    </div>
  );
}
